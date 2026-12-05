'use client';

import { useLayoutEffect, type ReactNode } from 'react';
import HomeParticleBackground from '@/components/HomeParticleBackground';
import { HomeSectionEyebrow } from '@/components/HomeSectionEyebrow';
import { HomeSectionTitle } from '@/components/HomeSectionTitle';

/**
 * Wraps the ticket, checkout, registration and donation pages under /events/[id]/*
 * in the home page's design: particle background, purple-glass cards (via
 * `home-page-background` + `.home-page-layout`, same as /events) and the home
 * section eyebrow/title. `.mh-flow-page` maps the rest of the page's generic markup
 * onto the home tokens (see src/styles/public-flow.css).
 */
export default function EventFlowShell({ title, kicker, children }: { title: string; kicker?: string; children: ReactNode }) {
  useLayoutEffect(() => {
    document.body.classList.add('home-page-background', 'events-page-background');
    return () => {
      document.body.classList.remove('home-page-background', 'events-page-background');
    };
  }, []);

  return (
    <>
      <HomeParticleBackground />
      <div className="home-page-layout mh-flow-page relative z-[1] w-full">
        <header className="mh-flow-titlebar">
          <HomeSectionEyebrow label={kicker ?? 'Events'} />
          <HomeSectionTitle text={title} />
        </header>
        {children}
      </div>
    </>
  );
}
