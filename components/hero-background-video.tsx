"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface NavigatorConnection extends Navigator {
  connection?: {
    saveData?: boolean;
  };
}

export function HeroBackgroundVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [shouldLoad, setShouldLoad] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const saveData = (navigator as NavigatorConnection).connection?.saveData;

    if (prefersReducedMotion || saveData) return;

    let idleId: number | null = null;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const scheduleLoad = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(() => setShouldLoad(true), {
          timeout: 600,
        });
      } else {
        timeoutId = setTimeout(() => setShouldLoad(true), 150);
      }
    };

    if (document.readyState === "complete") {
      scheduleLoad();
    } else {
      window.addEventListener("load", scheduleLoad, { once: true });
    }

    return () => {
      window.removeEventListener("load", scheduleLoad);
      if (idleId !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!shouldLoad || !video) return;

    video.muted = true;
    video.defaultMuted = true;

    if (video.readyState >= 2) {
      setIsReady(true);
    }

    if (isInView && !isUserPaused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [shouldLoad, isInView, isUserPaused]);

  function handleTogglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    if (isUserPaused) {
      setIsUserPaused(false);
      video.play().catch(() => {});
    } else {
      setIsUserPaused(true);
      video.pause();
    }
  }

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0">
      {shouldLoad && (
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          width={1280}
          height={720}
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
          disableRemotePlayback
          onCanPlay={() => setIsReady(true)}
          onPlaying={() => setIsReady(true)}
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${
            isReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src="/hero/hero-studio.webm" type="video/webm" />
          <source src="/hero/hero-studio.mp4" type="video/mp4" />
        </video>
      )}

      {isReady && (
        <button
          type="button"
          onClick={handleTogglePlayback}
          aria-label={
            isUserPaused ? "Reproducir video de fondo" : "Pausar video de fondo"
          }
          className="pointer-events-auto absolute bottom-5 right-5 z-20 inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-[#151515]/55 text-white/80 backdrop-blur-sm transition-colors duration-150 hover:border-white/35 hover:text-white focus-visible:outline-2 focus-visible:outline-[#00ff99] focus-visible:outline-offset-2"
        >
          {isUserPaused ? (
            <Play className="size-4" aria-hidden="true" />
          ) : (
            <Pause className="size-4" aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  );
}
