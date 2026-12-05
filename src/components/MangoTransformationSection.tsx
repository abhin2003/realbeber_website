import React, { useEffect, useRef, useState } from 'react';
import { ASSET_SPECS } from '../data/fruits';
import { DevSpecBadgeDirect } from './DevSpecBadgeDirect';

interface MangoTransformationProps {
  showDevSpec: boolean;
  onGetNowClick?: () => void;
  onOrderNowClick?: () => void;
}

export const MangoTransformationSection: React.FC<MangoTransformationProps> = ({
  showDevSpec,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const targetTimeRef = useRef(0);
  const smoothedTimeRef = useRef(0);
  const durationRef = useRef(5);
  const rafIdRef = useRef<number | null>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [debugProgress, setDebugProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Ensure the video is never auto-played and starts paused for pure scroll scrubbing
    video.pause();

    const getScrollProgress = () => {
      const container = containerRef.current;
      if (!container) return 0;
      const rect = container.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      if (scrollableDistance <= 0) return 0;
      return Math.max(0, Math.min(1, -rect.top / scrollableDistance));
    };

    const syncTargetFromScroll = () => {
      const progress = getScrollProgress();
      // Clamp slightly shy of exact end timestamp so the final crisp frame remains painted
      const maxScrubTime = Math.max(0, durationRef.current - 1 / 30);
      targetTimeRef.current = progress * maxScrubTime;

      if (showDevSpec) {
        setDebugProgress(progress);
      }
    };

    const scrubStep = () => {
      const v = videoRef.current;
      if (v && v.readyState >= 1) {
        const target = targetTimeRef.current;
        const diff = target - smoothedTimeRef.current;

        if (Math.abs(diff) < 0.008) {
          smoothedTimeRef.current = target;
        } else {
          smoothedTimeRef.current += diff * 0.35;
        }

        const desired = smoothedTimeRef.current;
        if (!v.seeking && Math.abs(v.currentTime - desired) > 0.008) {
          v.currentTime = desired;
        }

        if (Math.abs(target - smoothedTimeRef.current) > 0.002 || Math.abs(v.currentTime - target) > 0.01) {
          rafIdRef.current = requestAnimationFrame(scrubStep);
          return;
        }
      }

      rafIdRef.current = null;
    };

    const ensureScrubLoop = () => {
      if (rafIdRef.current === null) {
        rafIdRef.current = requestAnimationFrame(scrubStep);
      }
    };

    const handleScroll = () => {
      syncTargetFromScroll();
      ensureScrubLoop();
    };

    const handleLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        durationRef.current = video.duration;
      }
      video.pause();
      syncTargetFromScroll();
      smoothedTimeRef.current = targetTimeRef.current;
      if (Math.abs(video.currentTime - targetTimeRef.current) > 0.008) {
        video.currentTime = targetTimeRef.current;
      }
    };

    const handleLoadedData = () => {
      setIsVideoReady(true);
      syncTargetFromScroll();
      ensureScrubLoop();
    };

    const handleSeeked = () => {
      const target = targetTimeRef.current;
      if (Math.abs(video.currentTime - target) > 0.012) {
        ensureScrubLoop();
      }
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('seeked', handleSeeked);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    // Initialize state if metadata was already cached
    if (video.readyState >= 1) {
      handleLoadedMetadata();
    }
    if (video.readyState >= 2) {
      handleLoadedData();
    } else {
      video.load();
    }

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('seeked', handleSeeked);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [showDevSpec]);

  return (
    <section
      id="transformation"
      ref={containerRef}
      aria-label="Fresh Mango to Freeze-Dried Chips Transformation"
      className="relative h-[350vh]"
      style={{
        background:
          'linear-gradient(120deg, #C7D0B9 0%, #B8C6AE 24%, #DFD0BF 52%, #DDA88F 78%, #D47F6B 100%)',
      }}
    >
      {/* Sticky Fullscreen Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Initial-frame WebP poster underlayer prevents black flash before first video decode */}
        <img
          src="/assets/mango-transform-poster.webp"
          alt="Fresh glossy mango before transformation"
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-contain md:object-cover object-center pointer-events-none select-none transition-opacity duration-200 ${
            isVideoReady ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* Scroll-scrubbed Asset 02 Video (all-intra IDR keyframes, muted, playsInline, no autoplay) */}
        <video
          ref={videoRef}
          src="/assets/mango-transform.mp4"
          poster="/assets/mango-transform-poster.webp"
          preload="auto"
          muted
          playsInline
          disablePictureInPicture
          width={1280}
          height={720}
          className="relative z-10 w-full h-full object-contain md:object-cover object-center pointer-events-none select-none max-md:[mask-image:linear-gradient(to_bottom,transparent_0%,black_7%,black_93%,transparent_100%)]"
        />

        {showDevSpec && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[340px] z-30 pointer-events-none">
            <DevSpecBadgeDirect
              config={ASSET_SPECS.transformationSequence}
              currentStage="Asset 02 Scroll Scrub"
              progress={debugProgress}
            />
          </div>
        )}
      </div>
    </section>
  );
};
