"use client";

import { useEffect, useRef, useState } from "react";

type Props = { src: string; poster: string };

/* Background video that only downloads when its section approaches the viewport. */
export function LazyVideo({ src, poster }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (load) ref.current?.play().catch(() => {});
  }, [load]);

  return (
    <video ref={ref} muted loop playsInline preload="none" poster={poster} aria-hidden="true">
      {load && <source src={src} type="video/mp4" />}
    </video>
  );
}
