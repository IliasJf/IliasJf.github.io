"use client";

import { useEffect, useRef } from "react";

/**
 * A short silent loop of an app in use. Nothing downloads until it is near the screen
 * (preload="none"); it plays while visible and pauses when it scrolls away. People who
 * ask for reduced motion see the still picture instead.
 */
export function LoopVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      width={1440}
      height={810}
      className="aspect-video w-full object-cover"
    />
  );
}
