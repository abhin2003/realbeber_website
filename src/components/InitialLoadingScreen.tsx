import React, { useEffect, useRef, useState } from 'react';

interface InitialLoadingScreenProps {
  onComplete: () => void;
}

export const InitialLoadingScreen: React.FC<InitialLoadingScreenProps> = ({
  onComplete,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const completedRef = useRef(false);
  const [prefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const triggerComplete = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      onComplete();
    };

    if (prefersReducedMotion) {
      const reducedTimer = setTimeout(triggerComplete, 700);
      return () => clearTimeout(reducedTimer);
    }

    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {
        // Fallback if browser blocks autoplay so visitor is never stuck
        setTimeout(triggerComplete, 800);
      });
    }

    // Safety cap if video playback stalls
    const fallbackTimer = setTimeout(triggerComplete, 5000);
    return () => clearTimeout(fallbackTimer);
  }, [onComplete, prefersReducedMotion]);

  const handleVideoEnded = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  return (
    <div
      className="fixed inset-0 z-[9998] bg-[#161614] flex items-center justify-center overflow-hidden select-none"
      role="status"
      aria-label="Loading Real Beber"
    >
      <div
        className="w-28 sm:w-32 md:w-36 aspect-[360/460] flex items-center justify-center"
        style={{
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 74%, transparent 100%)',
          maskImage: 'radial-gradient(ellipse at center, black 74%, transparent 100%)',
        }}
      >
        {prefersReducedMotion ? (
          <img
            src="/assets/loading-pouch-poster.webp"
            alt="Real Beber pouch"
            width={360}
            height={460}
            className="w-full h-full object-contain pointer-events-none"
          />
        ) : (
          <video
            ref={videoRef}
            src="/assets/loading-pouch.mp4"
            poster="/assets/loading-pouch-poster.webp"
            autoPlay
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            onEnded={handleVideoEnded}
            width={360}
            height={460}
            aria-hidden="true"
            className="w-full h-full object-contain pointer-events-none"
          />
        )}
      </div>
    </div>
  );
};
