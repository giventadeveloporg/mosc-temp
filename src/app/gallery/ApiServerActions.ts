'use server';

/**
 * Public gallery data. The rules (tenant, public/active filters, search fields, sorting, media
 * limits) live in @adwiise/site-features/gallery so every satellite behaves the same; this file
 * only binds them to this site's backend and types.
 */
import {
  loadGalleryAlbum,
  loadGalleryAlbumFilterOptions,
  loadGalleryAlbums,
  loadGalleryCategories,
  loadGalleryEventFilterOptions,
  loadGalleryEventMedia,
  loadGalleryEvents,
  searchGalleryAlbums,
  searchGalleryEvents,
  type GalleryAlbumExtraFilters,
  type GalleryEventExtraFilters,
} from '@adwiise/site-features/gallery';
import { sfBackend } from '@/lib/site-features/backend';
import { fetchWithJwtRetry } from '@/lib/proxyHandler';
import { getTenantId, getApiBaseUrl } from '@/lib/env';
import { isYoutubeGalleryMedia, youtubeWatchUrl } from '@/lib/gallery/youtubeMedia';
import type {
  EventDetailsDTO,
  EventMediaDTO,
  GalleryAlbumDTO,
  GalleryAlbumWithMedia,
  GalleryCategoryDTO,
  GalleryYoutubeVideoDTO,
} from '@/types';

export type { GalleryAlbumExtraFilters, GalleryEventExtraFilters };

export interface GalleryAlbumFilterOptions {
  categories: GalleryCategoryDTO[];
  years: number[];
  locations: string[];
}

export interface GalleryEventFilterOptions {
  years: number[];
  locations: string[];
  eventTypes: { id: number; name: string }[];
}

export interface GalleryEventWithMedia {
  event: EventDetailsDTO;
  media: EventMediaDTO[];
  totalMediaCount: number;
}

export interface GalleryPageData {
  eventsWithMedia: GalleryEventWithMedia[];
  totalEvents: number;
  currentPage: number;
  totalPages: number;
}

export interface GalleryPageDataWithAlbums {
  eventsWithMedia: GalleryEventWithMedia[];
  albumsWithMedia: GalleryAlbumWithMedia[];
  totalEvents: number;
  totalAlbums: number;
  currentPage: number;
  totalPages: number;
}

export async function fetchEventsForGallery(
  page: number = 0,
  size: number = 12,
  searchTerm: string = '',
  startDate?: string,
  endDate?: string,
  extraFilters?: GalleryEventExtraFilters,
): Promise<GalleryPageData> {
  return loadGalleryEvents<EventDetailsDTO, EventMediaDTO>(sfBackend, page, size, searchTerm, startDate, endDate, extraFilters);
}

export async function fetchEventMedia(
  eventId: number,
  page: number = 0,
  size: number = 20,
): Promise<{ media: EventMediaDTO[]; totalCount: number }> {
  return loadGalleryEventMedia<EventMediaDTO>(sfBackend, eventId, page, size);
}

export async function searchEventsForGallery(searchTerm: string, startDate?: string, endDate?: string): Promise<EventDetailsDTO[]> {
  return searchGalleryEvents<EventDetailsDTO>(sfBackend, searchTerm, startDate, endDate);
}

export async function searchAlbumsForGalleryTypeahead(query: string): Promise<GalleryAlbumDTO[]> {
  return searchGalleryAlbums<GalleryAlbumDTO>(sfBackend, query);
}

export async function fetchAlbumsForGallery(
  page: number = 0,
  size: number = 12,
  searchTerm: string = '',
  startDate?: string,
  endDate?: string,
  extraFilters?: GalleryAlbumExtraFilters,
): Promise<{ albumsWithMedia: GalleryAlbumWithMedia[]; totalAlbums: number; currentPage: number; totalPages: number }> {
  return loadGalleryAlbums<GalleryAlbumDTO, EventMediaDTO>(sfBackend, page, size, searchTerm, startDate, endDate, extraFilters) as Promise<{
    albumsWithMedia: GalleryAlbumWithMedia[];
    totalAlbums: number;
    currentPage: number;
    totalPages: number;
  }>;
}

export async function fetchAlbumWithMedia(albumId: number): Promise<GalleryAlbumWithMedia | null> {
  return loadGalleryAlbum<GalleryAlbumDTO, EventMediaDTO>(sfBackend, albumId) as Promise<GalleryAlbumWithMedia | null>;
}

export async function fetchGalleryCategoriesForGallery(): Promise<GalleryCategoryDTO[]> {
  return loadGalleryCategories<GalleryCategoryDTO>(sfBackend);
}

export async function fetchGalleryAlbumFilterOptions(): Promise<GalleryAlbumFilterOptions> {
  return loadGalleryAlbumFilterOptions<GalleryCategoryDTO>(sfBackend);
}

export async function fetchGalleryEventFilterOptions(): Promise<GalleryEventFilterOptions> {
  return loadGalleryEventFilterOptions(sfBackend);
}

// ---- MOSC only: YouTube items for the static gallery pages ----

function getApiBase() {
  return getApiBaseUrl();
}

export type AlbumYoutubeItem = {
  youtubeUrl: string;
  title?: string | null;
  description?: string | null;
};

/**
 * YouTube items saved on the CMS album that backs a static gallery page
 * (`description` starts with `static_slug={slug}`).
 */
export async function fetchYoutubeItemsForStaticSlug(slug: string): Promise<AlbumYoutubeItem[]> {
  const marker = `static_slug=${slug}`;
  try {
    const tenantId = getTenantId();
    const albumParams = new URLSearchParams();
    albumParams.append('tenantId.equals', tenantId);
    albumParams.append('description.contains', marker);
    albumParams.append('isPublic.equals', 'true');
    albumParams.append('size', '10');

    const albumResponse = await fetchWithJwtRetry(
      `${getApiBase()}/api/gallery-albums?${albumParams.toString()}`,
      { cache: 'no-store' }
    );
    if (!albumResponse.ok) return [];

    const albums = (await albumResponse.json()) as GalleryAlbumDTO[];
    const album = (Array.isArray(albums) ? albums : []).find((row) =>
      row.description?.trim().startsWith(marker)
    );
    if (!album?.id) return [];

    const mediaParams = new URLSearchParams();
    mediaParams.append('tenantId.equals', tenantId);
    mediaParams.append('albumId.equals', String(album.id));
    mediaParams.append('isPublic.equals', 'true');
    mediaParams.append('sort', 'displayOrder,asc');
    mediaParams.append('size', '100');

    const mediaResponse = await fetchWithJwtRetry(
      `${getApiBase()}/api/event-medias?${mediaParams.toString()}`,
      { cache: 'no-store' }
    );
    if (!mediaResponse.ok) return [];

    const media = (await mediaResponse.json()) as EventMediaDTO[];
    if (!Array.isArray(media)) return [];

    return media
      .filter((item) => isYoutubeGalleryMedia(item))
      .map((item) => ({
        youtubeUrl: youtubeWatchUrl(item) || '',
        title: item.title,
        description: item.description,
      }))
      .filter((item) => item.youtubeUrl);
  } catch (error) {
    console.error('[fetchYoutubeItemsForStaticSlug]', slug, error);
    return [];
  }
}

function parseGalleryVideoList(data: unknown): GalleryYoutubeVideoDTO[] {
  if (Array.isArray(data)) return data as GalleryYoutubeVideoDTO[];
  if (data && typeof data === 'object' && Array.isArray((data as { content?: unknown }).content)) {
    return (data as { content: GalleryYoutubeVideoDTO[] }).content;
  }
  return [];
}

/** Active YouTube videos configured for the MOSC redesign gallery. */
export async function fetchGalleryYoutubeVideos(): Promise<GalleryYoutubeVideoDTO[]> {
  try {
    const params = new URLSearchParams();
    params.set('tenantId.equals', getTenantId());
    params.set('isActive.equals', 'true');
    params.set('sort', 'displayOrder,asc');
    params.set('size', '100');
    const res = await fetchWithJwtRetry(
      `${getApiBase()}/api/gallery-youtube-videos?${params.toString()}`,
      { cache: 'no-store' },
      'gallery-youtube-videos-public'
    );
    if (!res.ok) return [];
    return parseGalleryVideoList(await res.json()).filter((video) => Boolean(video.youtubeUrl?.trim()));
  } catch (error) {
    console.error('Error fetching gallery YouTube videos:', error);
    return [];
  }
}
