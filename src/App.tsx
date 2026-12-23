/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, lazy, Suspense } from 'react';
import { PageTab } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { updatePageSeo } from './utils/seo';
import { PAGE_PATHS, pageTabFromLocation } from './utils/routes';

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const GetConnectedPage = lazy(() => import('./pages/GetConnectedPage').then((m) => ({ default: m.GetConnectedPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const GallerySection = lazy(() => import('./components/GallerySection').then((m) => ({ default: m.GallerySection })));
const VideoGallerySection = lazy(() => import('./components/VideoGallerySection').then((m) => ({ default: m.VideoGallerySection })));
const EbooksSection = lazy(() => import('./components/EbooksSection').then((m) => ({ default: m.EbooksSection })));
const ChurchCalendarSection = lazy(() => import('./components/ChurchCalendarSection').then((m) => ({ default: m.ChurchCalendarSection })));
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));
const PlanVisitModal = lazy(() => import('./components/PlanVisitModal').then((m) => ({ default: m.PlanVisitModal })));
const PrayerRequestModal = lazy(() => import('./components/PrayerRequestModal').then((m) => ({ default: m.PrayerRequestModal })));

const PageFallback: React.FC = () => (
  <div className="flex min-h-[50vh] items-center justify-center bg-[#fbf8f0] text-sm font-medium text-[#12372c]" role="status" aria-live="polite">
    Loading page…
  </div>
);

export default function App() {
  const [currentTab, setCurrentTab] = useState<PageTab>(() =>
    typeof window === 'undefined' ? 'home' : pageTabFromLocation(window.location)
  );
  const [planVisitModalOpen, setPlanVisitModalOpen] = useState(false);
  const [prayerModalOpen, setPrayerModalOpen] = useState(false);

  const navigateTo = (tab: PageTab) => {
    const path = PAGE_PATHS[tab];
    if (window.location.pathname !== path || window.location.hash || window.location.search) {
      window.history.pushState(null, '', path);
    }
    setCurrentTab(tab);
  };

  // Keep the rendered page in sync with browser back and forward navigation.
  useEffect(() => {
    const handlePopState = () => setCurrentTab(pageTabFromLocation(window.location));
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync document page title, meta description, canonical link, open graph, and breadcrumbs
  useEffect(() => {
    updatePageSeo(currentTab);
    const canonicalPath = PAGE_PATHS[currentTab];
    if (window.location.pathname !== canonicalPath || window.location.hash || window.location.search) {
      window.history.replaceState(null, '', canonicalPath);
    }
    setPlanVisitModalOpen(false);
    setPrayerModalOpen(false);
  }, [currentTab]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      {/* Top Navbar */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={navigateTo}
        onOpenPlanVisit={() => setPlanVisitModalOpen(true)}
        onOpenPrayerModal={() => setPrayerModalOpen(true)}
      />

      {/* Main Page View */}
      <main className="flex-1">
        {currentTab === 'home' && (
          <HomePage
            onSelectTab={navigateTo}
            onOpenPlanVisit={() => setPlanVisitModalOpen(true)}
          />
        )}

        {currentTab !== 'home' && (
          <Suspense fallback={<PageFallback />}>
            {currentTab === 'about' && (
              <AboutPage
                onSelectTab={navigateTo}
                onOpenPlanVisit={() => setPlanVisitModalOpen(true)}
              />
            )}

            {currentTab === 'videos' && <VideoGallerySection />}

            {currentTab === 'ebooks' && (
              <EbooksSection onOpenPlanVisit={() => setPlanVisitModalOpen(true)} />
            )}

            {currentTab === 'events' && (
              <ChurchCalendarSection onOpenPlanVisit={() => setPlanVisitModalOpen(true)} />
            )}

            {currentTab === 'gallery' && <GallerySection />}

            {currentTab === 'connect' && (
              <GetConnectedPage
                onOpenPlanVisit={() => setPlanVisitModalOpen(true)}
                onOpenPrayerModal={() => setPrayerModalOpen(true)}
              />
            )}

            {currentTab === 'contact' && (
              <ContactPage onOpenPlanVisit={() => setPlanVisitModalOpen(true)} />
            )}

            {currentTab === 'admin' && (
              <AdminPage
                onNavigateHome={() => navigateTo('home')}
                onSelectTab={navigateTo}
              />
            )}
          </Suspense>
        )}
      </main>

      {/* Footer */}
      <Footer
        onSelectTab={navigateTo}
        onOpenPlanVisit={() => setPlanVisitModalOpen(true)}
        onOpenPrayerModal={() => setPrayerModalOpen(true)}
      />

      {/* Interactive Modals (lazy-loaded only when opened) */}
      {planVisitModalOpen && (
        <Suspense fallback={null}>
          <PlanVisitModal
            isOpen={planVisitModalOpen}
            onClose={() => setPlanVisitModalOpen(false)}
          />
        </Suspense>
      )}

      {prayerModalOpen && (
        <Suspense fallback={null}>
          <PrayerRequestModal
            isOpen={prayerModalOpen}
            onClose={() => setPrayerModalOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
