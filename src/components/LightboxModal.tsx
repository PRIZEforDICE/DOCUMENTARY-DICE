import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { DocumentaryPhoto } from '../data/documentaryData';
import { Language, UI_COPY } from '../data/localization';
import { DiePipIcon } from './DiePipIcon';

interface LightboxModalProps {
  photo: DocumentaryPhoto | null;
  lang?: Language;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = React.memo(
  ({ photo, lang = 'th', onClose, onPrev, onNext }) => {
  const t = UI_COPY[lang].lightbox;

  useEffect(() => {
    if (!photo) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [photo, onClose, onPrev, onNext]);

  if (!photo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${t.dialogAriaPrefix} ${photo.title}`}
      className="fixed inset-0 z-50 bg-[#141210]/96 text-[#EAE3D5] flex flex-col justify-between p-4 sm:p-8 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between gap-3 border-b border-[#38332B] pb-3.5 sm:pb-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <DiePipIcon face={photo.faceRef} size={20} variant="amber" />
          <p className="font-archive-mono text-xs text-[#B9B0A0] truncate">
            {photo.frameNumber} · {photo.categoryLabel} · {t.chapterRefPrefix}{' '}
            {photo.faceRef}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] text-xs font-medium border border-[#5B5346] text-[#F4EFE6] hover:bg-[#7A241A] hover:border-[#7A241A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          aria-label={t.closeAria}
        >
          <span>{t.closeBtn}</span>
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div
        className="relative flex-1 flex items-center justify-center my-3 sm:my-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onPrev}
          aria-label={t.prevAria}
          className="hidden sm:inline-flex items-center justify-center w-11 h-11 border border-[#4B443A] bg-[#1C1915] hover:border-[#EAE3D5] text-[#F4EFE6] transition-colors mr-4 cursor-pointer shrink-0"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="max-h-full max-w-5xl w-full flex items-center justify-center">
          {photo.src ? (
            <div className="p-1.5 sm:p-2 bg-[#23201B] border border-[#3E3830]">
              <img
                src={photo.src}
                alt={photo.alt}
                referrerPolicy="no-referrer"
                decoding="async"
                className="max-h-[56vh] sm:max-h-[66vh] w-auto object-contain"
              />
            </div>
          ) : (
            <div className="w-full max-w-2xl p-6 sm:p-12 bg-[#1A1814] border border-[#4B443A] flex flex-col justify-between min-h-[300px] sm:min-h-[360px]">
              <div className="flex items-center justify-between pb-4 border-b border-[#38332B]">
                <span className="font-archive-mono text-xs text-[#D8A66D]">
                  {photo.frameNumber} · {photo.categoryLabel}
                </span>
                <DiePipIcon face={photo.faceRef} size={22} variant="amber" />
              </div>

              <div className="my-6 sm:my-8">
                <p className="font-archive-mono text-xs text-[#9C9384]">
                  {photo.exif} · {photo.timeOfDay}
                </p>
                <h4 className="mt-3 font-codex-display text-xl sm:text-3xl font-medium text-[#F4EFE6] leading-snug text-balance">
                  {photo.title}
                </h4>
                <p className="mt-4 text-sm text-[#C5BDB0] leading-relaxed">
                  {t.locationPrefix} {photo.location}
                </p>
              </div>

              <div className="pt-4 border-t border-[#38332B] flex items-center justify-between font-archive-mono text-xs text-[#9C9384]">
                <span>DICE ARCHIVE</span>
                <span>PRIZE FOR DICE | DOCUMENTARY</span>
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onNext}
          aria-label={t.nextAria}
          className="hidden sm:inline-flex items-center justify-center w-11 h-11 border border-[#4B443A] bg-[#1C1915] hover:border-[#EAE3D5] text-[#F4EFE6] transition-colors ml-4 cursor-pointer shrink-0"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <div
        className="max-w-5xl mx-auto w-full border-t border-[#38332B] pt-3.5 sm:pt-4 flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <h3 className="font-codex-display text-base sm:text-lg font-bold text-[#F4EFE6]">
            {photo.title}
          </h3>
          <p className="mt-1 text-xs sm:text-sm italic text-[#C5BDB0] max-w-2xl leading-relaxed">
            {photo.caption}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1 font-archive-mono text-xs text-[#9C9384] shrink-0">
          <span>{photo.exif}</span>
          <span aria-hidden="true">·</span>
          <span>{photo.location}</span>
          <span aria-hidden="true">·</span>
          <span>{photo.timeOfDay}</span>
        </div>

        <div className="flex sm:hidden items-center gap-2 pt-1">
          <button
            type="button"
            onClick={onPrev}
            className="flex-1 min-h-[44px] py-2.5 border border-[#4B443A] text-xs font-medium text-[#F4EFE6] cursor-pointer"
          >
            {t.prevBtn}
          </button>
          <button
            type="button"
            onClick={onNext}
            className="flex-1 min-h-[44px] py-2.5 border border-[#4B443A] text-xs font-medium text-[#F4EFE6] cursor-pointer"
          >
            {t.nextBtn}
          </button>
        </div>
      </div>
    </div>
  );
});
