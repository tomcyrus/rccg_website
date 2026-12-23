import React from 'react';
import { Facebook, Globe2, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { PageTab } from '../types';
import { ChurchBrandLogo } from './ChurchBrandLogo';
import { CHURCH_CONFIG } from '../config/church';

interface FooterProps {
  onSelectTab: (tab: PageTab) => void;
  onOpenPlanVisit: () => void;
  onOpenPrayerModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab }) => {
  return (
    <footer className="relative overflow-hidden border-t-4 border-[#efb21c] bg-[#006446] text-white">
      <div className="absolute inset-0 bg-gradient-to-r from-[#006446] via-[#006b4c] to-[#004c38]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <div className="grid items-center gap-6 md:grid-cols-12 md:divide-x md:divide-white/30">
          <div className="md:col-span-4 md:pr-6">
            <ChurchBrandLogo variant="light" size="lg" />
          </div>

          <div className="flex items-start gap-3 md:col-span-3 md:px-6">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 fill-white text-white" aria-hidden="true" />
            <div className="text-xs leading-relaxed text-emerald-50">
              <strong className="block text-white">{CHURCH_CONFIG.location.venueName}</strong>
              {CHURCH_CONFIG.location.fullAddress}
              <span className="block text-[10px] text-emerald-100">{CHURCH_CONFIG.location.label}</span>
            </div>
          </div>

          <div className="space-y-2 text-xs text-emerald-50 md:col-span-3 md:px-6">
            <a href={CHURCH_CONFIG.phone.href} className="flex items-center gap-2 hover:text-[#efb21c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efb21c]">
              <Phone className="h-4 w-4 fill-white" aria-hidden="true" />
              {CHURCH_CONFIG.phone.display}
            </a>
            <a href={CHURCH_CONFIG.email.href} className="flex items-center gap-2 hover:text-[#efb21c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efb21c]">
              <Mail className="h-4 w-4 fill-white" aria-hidden="true" />
              {CHURCH_CONFIG.email.address}
            </a>
            <a href={CHURCH_CONFIG.siteUrl} className="flex items-center gap-2 hover:text-[#efb21c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efb21c]">
              <Globe2 className="h-4 w-4" aria-hidden="true" />
              {CHURCH_CONFIG.preferredDomain}
            </a>
          </div>

          <div className="flex items-center gap-3 md:col-span-2 md:justify-end md:pl-6">
            <a
              href={CHURCH_CONFIG.social.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="RCCG Kingdom First Assembly on YouTube"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#006446] transition hover:bg-[#efb21c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efb21c]"
            >
              <Youtube className="h-5 w-5 fill-current" aria-hidden="true" />
            </a>
            <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-[#006446]" title="Facebook coming soon">
              <Facebook className="h-5 w-5 fill-current" />
            </span>
            <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-[#006446]" title="Instagram coming soon">
              <Instagram className="h-5 w-5" />
            </span>
          </div>
        </div>

        <div className="mt-7 border-t border-white/25 pt-4 text-center text-[11px] text-emerald-50">
          <button
            type="button"
            onClick={() => {
              onSelectTab('admin');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="cursor-default select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efb21c]"
            aria-label="Church administration"
            title="RCCG KFA"
          >
            ©
          </button>{' '}
          {new Date().getFullYear()} {CHURCH_CONFIG.name}. All Rights Reserved.
          <span className="mx-3" aria-hidden="true">|</span>
          {CHURCH_CONFIG.tagline}
        </div>
      </div>
    </footer>
  );
};
