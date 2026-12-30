import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ProfileConfig } from '../types';

interface HeroProfileProps {
  profile: ProfileConfig;
  onExplode?: () => void;
}

export const HeroProfile: React.FC<HeroProfileProps> = ({ profile, onExplode }) => {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const reduceMotion = useReducedMotion();
  const photoCount = 1 + (profile.avatarVariants?.length ?? 0);
  const canRotate = photoCount > 1;
  const activeIndex = photoIndex % photoCount;
  const variant = activeIndex > 0 ? profile.avatarVariants?.[activeIndex - 1] : undefined;
  const image = variant?.src ?? profile.avatarImage;
  const alt = variant ? `${profile.name} — ${variant.label}` : profile.name;

  useEffect(() => {
    for (const variant of profile.avatarVariants ?? []) {
      const preload = new Image();
      preload.src = variant.src;
    }
  }, [profile.avatarVariants]);

  function handleAvatarClick() {
    if (canRotate) {
      setPhotoIndex(index => (index + 1) % photoCount);
    } else {
      onExplode?.();
    }
  }

  return (
    <section className="relative mb-8 bg-slate-950/80 border-l-4 border-l-emerald-400 border border-slate-800/90 rounded-xl p-6 sm:p-8 shadow-2xl backdrop-blur-md overflow-hidden">
      {/* Decorative emerald subtle radial glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8">
        {/* Avatar / Photo Container */}
        <button
          type="button"
          className="relative group shrink-0 cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
          onClick={handleAvatarClick}
          aria-label={canRotate ? `Change profile photo. Current: ${variant?.label ?? 'Original photo'}` : 'Trigger node explosion'}
          title={canRotate ? 'Click to change profile photo' : 'Click avatar to detonate node explosion!'}
          style={{ perspective: 600 }}
        >
          <span className="relative block w-28 h-28 sm:w-36 sm:h-36">
            <AnimatePresence initial={false} mode="wait">
              <motion.span
                key={activeIndex}
                initial={{ rotateY: reduceMotion ? 0 : -90 }}
                animate={{ rotateY: 0 }}
                exit={{ rotateY: reduceMotion ? 0 : 90 }}
                transition={{ duration: reduceMotion ? 0 : 0.18, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-full overflow-hidden border-2 border-emerald-400 shadow-xl bg-slate-900 flex items-center justify-center"
                style={{ backfaceVisibility: 'hidden' }}
              >
                {image && !failedImages.includes(image) ? (
                  <img
                    src={image}
                    alt={alt}
                    className="w-full h-full object-cover motion-safe:group-hover:scale-105 motion-safe:transition-transform duration-300"
                    style={{ objectPosition: variant?.position }}
                    onError={() => setFailedImages(previous => [...previous, image])}
                  />
                ) : (
                  <i className="fa-solid fa-user-graduate text-5xl text-emerald-400" aria-hidden="true"></i>
                )}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="absolute -bottom-1 -right-1 bg-emerald-400 text-slate-950 p-1.5 rounded-full shadow-lg border border-slate-950 text-xs" aria-hidden="true">
            <i className={canRotate ? 'fa-solid fa-rotate' : 'fa-solid fa-burst motion-safe:animate-spin'}></i>
          </span>
        </button>

        {/* Profile Details */}
        <div className="flex-1 text-center md:text-left space-y-3">
          <div>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3">
              <h1 className="font-serif font-semibold text-3xl sm:text-5xl text-heading tracking-tight leading-tight">
                {profile.name}
              </h1>
              <span className="text-lg sm:text-xl font-sans text-slate-400">
                ({profile.chineseName})
              </span>
            </div>
            <p className="mt-2 text-sm sm:text-base font-medium text-emerald-400">
              {profile.role} · Differential Geometry &amp; Geometric Analysis
            </p>
          </div>

          <div className="text-xs sm:text-sm text-slate-300 space-y-1.5 leading-relaxed font-sans">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <i className="fa-solid fa-building text-emerald-400 w-4 text-center"></i>
              <span>{profile.department}, {profile.institution}</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2">
              <i className="fa-solid fa-envelope text-emerald-400 w-4 text-center"></i>
              <span className="text-emerald-300 font-mono break-words">{profile.primaryEmail}</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2">
              <i className="fa-solid fa-location-dot text-emerald-400 w-4 text-center"></i>
              <span>{profile.location}</span>
            </div>
          </div>

          {/* Social Links Bar */}
          <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-2 font-sans text-xs font-medium">
            {profile.links.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-slate-300 hover:text-emerald-400 border-b border-transparent hover:border-emerald-400 pb-0.5 transition"
              >
                <i className={`${link.icon} text-emerald-400`}></i>
                <span>{link.name}</span>
                <i className="fa-solid fa-arrow-up-right-from-square text-[9px] opacity-60"></i>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
