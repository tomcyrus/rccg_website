import React, { useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { usePublicContent } from '../hooks/usePublicContent';
import type { YouTubeVideoItem } from '../types';
import { getYouTubeEmbedUrl, getYouTubeThumbnailUrl } from '../utils/youtube';
import { CHURCH_CONFIG } from '../config/church';

interface FeaturedSermonSectionProps {
  onOpenPlanVisit: () => void;
  onNavigateVideos?: () => void;
}

const OFFICIAL_LATEST_VIDEO_ID = 'FUAhAuUbDz4';

export const FeaturedSermonSection: React.FC<FeaturedSermonSectionProps> = ({
  onNavigateVideos,
}) => {
  const { items: videos, loading } = usePublicContent<YouTubeVideoItem>('videos');
  const [playerActive, setPlayerActive] = useState(false);

  const featuredVideo =
    videos.find(video => video.isFeatured && video.category === 'sunday-service')
    ?? videos.find(video => video.category === 'sunday-service')
    ?? videos.find(video => video.isFeatured)
    ?? videos[0];
  const youtubeId = featuredVideo?.youtubeId || OFFICIAL_LATEST_VIDEO_ID;
  const playerTitle = featuredVideo?.title || 'RCCG Kingdom First Assembly Sunday Service';

  return (
    <section id="latest-sermon-section" className="border-b border-[#e7dfcf] bg-white py-10 sm:py-14">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:px-10">
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#07142d] shadow-lg ring-1 ring-black/10">
          {playerActive ? (
            <iframe
              src={getYouTubeEmbedUrl(youtubeId, true)}
              title={playerTitle}
              className="absolute inset-0 h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlayerActive(true)}
              aria-label={`Play sermon: ${playerTitle}`}
              className="group relative flex h-full w-full cursor-pointer items-center justify-center bg-[#07142d] text-white focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#f3bf35]"
            >
              {!loading && (
                <img
                  src={getYouTubeThumbnailUrl(youtubeId, 'hq')}
                  alt={playerTitle}
                  width={480}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                />
              )}
              <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" aria-hidden="true" />
              <span className="relative z-10 flex h-16 w-20 items-center justify-center rounded-2xl bg-[#ed1234] text-white shadow-2xl transition duration-200 group-hover:scale-110 group-hover:bg-[#cf0d2a] sm:h-20 sm:w-24">
                <Play className="ml-1 h-8 w-8 fill-white sm:h-10 sm:w-10" aria-hidden="true" />
              </span>
            </button>
          )}
        </div>

        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#b37d00]">
            Watch &amp; Be Blessed
          </p>
          <h2 className="mt-1 [font-family:Georgia,serif] text-4xl font-black leading-tight text-[#102441] sm:text-5xl">
            Our Messages Online
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#46515f] sm:text-base">
            Can’t join us in person? Worship with us online through our YouTube channel. Watch our latest services and past messages.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={CHURCH_CONFIG.social.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#ed1234] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#cf0d2a]"
            >
              <span className="flex h-5 w-7 items-center justify-center rounded bg-white text-[#ed1234]" aria-hidden="true">
                <Play className="ml-0.5 h-3 w-3 fill-current" />
              </span>
              Watch on YouTube
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            {onNavigateVideos && (
              <button
                onClick={onNavigateVideos}
                className="inline-flex items-center gap-1 px-2 py-3 text-sm font-bold text-[#006b4f] transition hover:text-[#004c38]"
              >
                All Messages
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
