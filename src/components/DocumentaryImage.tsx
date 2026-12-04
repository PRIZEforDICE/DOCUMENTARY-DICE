import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { DocumentaryPhoto } from '../data/documentaryData';
import { Language, UI_COPY } from '../data/localization';
import { DiePipIcon } from './DiePipIcon';

interface DocumentaryImageProps {
  photo: DocumentaryPhoto;
  lang?: Language;
  darkSurface?: boolean;
  onInspect?: (photo: DocumentaryPhoto) => void;
  priority?: boolean;
  className?: string;
}

export const DocumentaryImage: React.FC<DocumentaryImageProps> = React.memo(
  ({
    photo,
    lang = 'th',
    darkSurface = false,
    onInspect,
    priority = false,
    className = '',
  }) => {
  const [hasError, setHasError] = useState(false);
  const t = UI_COPY[lang].image;

  const aspectMap: Record<DocumentaryPhoto['aspectRatio'], string> = {
    '16:9': 'aspect-video',
    '3:2': 'aspect-[3/2]',
    '4:3': 'aspect-[4/3]',
    '3:4': 'aspect-[3/4]',
    '4:5': 'aspect-[4/5]',
    '1:1': 'aspect-square',
  };

  const aspectClass = aspectMap[photo.aspectRatio];
  const useContain =
    photo.aspectRatio === '3:4' ||
    photo.aspectRatio === '4:5' ||
    photo.aspectRatio === '1:1';

  const showImage = Boolean(photo.src) && !hasError;

  return (
    <figure className={`group ${className}`}>
      <div
        className={`p-2 sm:p-3 border ${
          darkSurface
            ? 'bg-[#1D1B18] border-[#423C33] outline outline-1 outline-[#2E2A24] -outline-offset-4'
            : 'bg-[#FAF6EB] border-[#B7AA92] outline outline-1 outline-[#DFD6C3] -outline-offset-4'
        }`}
      >
        <div
          className={`relative overflow-hidden border ${aspectClass} ${
            darkSurface
              ? 'bg-[#141210] border-[#2E2A24]'
              : 'bg-[#EAE3D5] border-[#CFC4AE]'
          }`}
        >
          {showImage ? (
            <img
              src={photo.src}
              alt={photo.alt}
              referrerPolicy="no-referrer"
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={priority ? 'high' : undefined}
              onError={() => setHasError(true)}
              className={`w-full h-full ${
                useContain ? 'object-contain bg-[#11100E]' : 'object-cover'
              }`}
            />
          ) : (
            <div
              className={`w-full h-full flex flex-col justify-between p-5 sm:p-8 ${
                darkSurface
                  ? 'bg-[#161411] text-[#EAE3D5]'
                  : 'bg-[#F4EFE6] text-[#1C1915]'
              }`}
            >
              <div className="flex items-center justify-between gap-3 border-b border-current/15 pb-3">
                <span className="font-archive-mono text-[11px] uppercase tracking-wider opacity-75">
                  {photo.exif} · {photo.timeOfDay}
                </span>
                <DiePipIcon
                  face={photo.faceRef}
                  size={18}
                  variant={darkSurface ? 'amber' : 'cinnabar'}
                />
              </div>

              <div className="my-auto py-4">
                <p
                  className={`font-archive-mono text-[11px] tracking-wider ${
                    darkSurface ? 'text-[#D8A66D]' : 'text-[#7A241A]'
                  }`}
                >
                  {photo.frameNumber} · {photo.categoryLabel}
                </p>
                <h4 className="mt-2 font-codex-display text-xl sm:text-2xl font-medium leading-snug text-balance">
                  {photo.title}
                </h4>
              </div>

              <div className="pt-3 border-t border-current/15 flex items-center justify-between font-archive-mono text-[11px] opacity-80">
                <span>{photo.location}</span>
                <span>{t.fallbackBadge}</span>
              </div>
            </div>
          )}

          {onInspect && (
            <button
              type="button"
              onClick={() => onInspect(photo)}
              aria-label={`${t.expandAriaPrefix} ${photo.title}`}
              className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-3 py-2 sm:py-1.5 min-h-[36px] text-xs font-normal bg-[#1C1915]/90 text-[#F4EFE6] border border-[#5B5346] opacity-95 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-150 hover:bg-[#7A241A] cursor-pointer whitespace-nowrap"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.expandBtn}</span>
            </button>
          )}
        </div>
      </div>

      <figcaption className="mt-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-2">
        <p
          className={`text-xs sm:text-[13px] italic leading-relaxed ${
            darkSurface ? 'text-[#BEB6A6]' : 'text-[#524C42]'
          }`}
        >
          {photo.caption}
        </p>
        <span
          className={`font-archive-mono text-[11px] tracking-wider uppercase whitespace-nowrap shrink-0 ${
            darkSurface ? 'text-[#928A7B]' : 'text-[#736C60]'
          }`}
        >
          {photo.frameNumber} · {photo.timeOfDay}
        </span>
      </figcaption>
    </figure>
  );
});
