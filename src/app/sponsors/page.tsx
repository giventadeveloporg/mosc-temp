import { SponsorsList } from '@adwiise/site-features/sponsors';
import SiteFeaturesUI from '@/components/site-features/SiteFeaturesUI';
import { sfBackend } from '@/lib/site-features/backend';
import '@adwiise/site-features/styles.css';
import '@/styles/site-features-theme.css';
import Link from 'next/link';
import HomeParticleBackground from '@/components/HomeParticleBackground';
import pageStyles from './SponsorsPage.module.css';

export const dynamic = 'force-dynamic';

/** /sponsors: data, search and paging come from @adwiise/site-features/sponsors. */
export default function SponsorsPage() {
  return (
    <>
      <HomeParticleBackground />
      <div className={`${pageStyles.sponsorsPage} home-page-layout relative z-[1] min-h-screen`} style={{ paddingTop: '100px' }}>
        <section className={`${pageStyles.topSection} py-16`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`${pageStyles.topbar} flex items-center mb-8 gap-4 px-16`}>
              <Link
                href="/"
                className={`${pageStyles.backButton} flex-shrink-0 h-14 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 hover:scale-105 px-3 sm:px-6`}
              >
                <div className={`${pageStyles.backButtonIcon} flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center`}>
                  <svg className={`${pageStyles.backButtonIconSvg} w-6 h-6`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                </div>
                <span className={`${pageStyles.backButtonText} font-semibold hidden sm:inline`}>Back to Home</span>
              </Link>
              <div className="flex-1 min-w-0">
                <h1 className={`${pageStyles.pageTitle} text-2xl sm:text-3xl font-bold mb-2`}>Our Sponsors</h1>
                <p className={`${pageStyles.pageDescription} text-sm sm:text-base`}>
                  Meet the organizations that support our community initiatives
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={`${pageStyles.mainSection} py-16`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SiteFeaturesUI><SponsorsList backend={sfBackend} /></SiteFeaturesUI>
          </div>
        </section>
      </div>
    </>
  );
}
