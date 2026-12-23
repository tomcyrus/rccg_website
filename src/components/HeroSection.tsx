import React from 'react';
import { ArrowRight, BookOpen, CalendarDays, MapPin, Play } from 'lucide-react';
import { PageTab } from '../types';
import { CHURCH_CONFIG } from '../config/church';
import heroImg from '../assets/images/reference/reference_hero_worship.jpg';

interface HeroSectionProps {
  onOpenPlanVisit: () => void;
  onNavigateAbout: () => void;
  onSelectTab?: (tab: PageTab) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenPlanVisit,
  onSelectTab,
}) => {
  const handleWatchOnline = () => {
    if (onSelectTab) {
      onSelectTab('videos');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    document.getElementById('latest-sermon-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLocationClick = () => {
    window.open(
      CHURCH_CONFIG.location.mapsUrl,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const handleScheduleClick = () => {
    if (onSelectTab) {
      onSelectTab('events');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    document.getElementById('church-calendar')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative bg-[#f6f3e9] pb-16 sm:pb-20">
      <section className="relative min-h-[610px] overflow-hidden bg-[#00563f] text-white sm:min-h-[620px] lg:min-h-[560px]">
        <div className="absolute inset-0 overflow-hidden lg:bottom-10">
          <img
            src={heroImg}
            alt="Joyful worshippers praising together at Kingdom First Assembly"
            width={394}
            height={356}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="h-full w-full object-cover object-[34%_center] saturate-[0.98] lg:ml-auto lg:w-auto lg:max-w-none lg:object-contain lg:object-right lg:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_14%,black_100%)] lg:[mask-image:linear-gradient(to_right,transparent_0%,black_14%,black_100%)]"
          />
          <div className="absolute inset-0 bg-[#006047]/10 mix-blend-color" />
        </div>

        <div className="absolute inset-0 bg-[#004c38]/70 lg:hidden" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,#004c38_0%,#004c38_36%,rgba(0,76,56,.96)_43%,rgba(0,76,56,.70)_49%,rgba(0,76,56,.28)_55%,transparent_62%)] lg:block" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#003c2e]/30 via-transparent to-black/5" />

        <div className="relative z-10 mx-auto flex min-h-[610px] max-w-7xl items-center px-5 pb-28 pt-16 sm:min-h-[620px] sm:px-8 sm:pt-20 lg:min-h-[560px] lg:px-10 lg:pb-24 lg:pt-16">
          <div className="max-w-[620px]">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.42em] text-white sm:text-base">
              Welcome to
            </p>

            <h1 className="[font-family:Georgia,serif] text-[43px] font-black uppercase leading-[0.88] tracking-[-0.025em] text-white drop-shadow-md sm:text-6xl lg:text-[68px]">
              <span className="block">Kingdom First</span>
              <span className="block text-[#f3bf35]">Assembly</span>
            </h1>

            <p className="mt-2 [font-family:Georgia,serif] text-2xl font-bold leading-tight text-white sm:text-3xl">
              Roselle, New Jersey
            </p>

            <div className="my-4 h-1 w-12 rounded-full bg-[#f3bf35]" />

            <p className="max-w-md text-xl font-semibold italic leading-tight text-white sm:text-[22px]">
              Putting God&apos;s Kingdom First.<br />
              Becoming Like Christ.
            </p>

            <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/95 sm:text-[15px]">
              Whether you are looking for a church home, exploring the Christian faith, or simply seeking a place to worship and grow spiritually, we would love to welcome you.
            </p>

            <div className="mt-5 flex flex-col gap-3 xs:flex-row">
              <button
                onClick={onOpenPlanVisit}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#c80e2c] px-5 py-3 text-xs font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#a50b24] sm:px-6 sm:text-sm"
              >
                <MapPin className="h-4 w-4 fill-white" />
                <span>Plan Your Visit</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={handleWatchOnline}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-white bg-[#003f31]/35 px-5 py-3 text-xs font-bold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#00563f] sm:px-6 sm:text-sm"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-current">
                  <Play className="ml-0.5 h-3 w-3 fill-current" />
                </span>
                Watch Live
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-20 mx-auto -mt-6 max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="grid overflow-hidden rounded-2xl border border-[#e8dfc9] bg-[#fffdf8] shadow-[0_16px_45px_rgba(36,52,42,0.18)] md:grid-cols-3 md:divide-x md:divide-[#d8caaa]">
          <button
            onClick={handleScheduleClick}
            className="group flex items-center gap-4 border-b border-[#e8dfc9] px-5 py-5 text-left transition hover:bg-red-50 md:border-b-0 lg:px-7"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#c80e2c] text-white shadow-md">
              <CalendarDays className="h-7 w-7" />
            </span>
            <span>
              <span className="block text-[11px] font-extrabold uppercase leading-tight text-[#14263a]">{CHURCH_CONFIG.services.sunday.name}</span>
              <span className="mt-1 block text-lg font-black leading-none text-[#c80e2c]">{CHURCH_CONFIG.services.sunday.displayTime}</span>
            </span>
          </button>

          <button
            onClick={handleScheduleClick}
            className="group flex items-center gap-4 border-b border-[#e8dfc9] px-5 py-5 text-left transition hover:bg-emerald-50 md:border-b-0 lg:px-7"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#056f4d] text-white shadow-md">
              <BookOpen className="h-7 w-7" />
            </span>
            <span>
              <span className="block text-[11px] font-extrabold uppercase leading-tight text-[#14263a]">{CHURCH_CONFIG.services.wednesday.name}</span>
              <span className="mt-1 block text-lg font-black leading-none text-[#056f4d]">{CHURCH_CONFIG.services.wednesday.displayTime}</span>
            </span>
          </button>

          <button
            onClick={handleLocationClick}
            className="group flex items-center gap-4 px-5 py-5 text-left transition hover:bg-amber-50 lg:px-7"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#efb21c] text-white shadow-md">
              <MapPin className="h-8 w-8 fill-white" />
            </span>
            <span>
              <span className="block text-[10px] font-extrabold uppercase tracking-wide text-[#263449]">{CHURCH_CONFIG.location.label}</span>
              <span className="block text-base font-black leading-tight text-[#14263a]">{CHURCH_CONFIG.location.venueName}</span>
              <span className="block text-xs leading-snug text-[#263449]">{CHURCH_CONFIG.location.streetAddress}<br />{CHURCH_CONFIG.location.cityStateZip}</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
