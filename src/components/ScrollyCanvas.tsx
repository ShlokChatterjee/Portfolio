"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform } from "framer-motion";
import Overlay from "./Overlay";
import Header from "./Header";

const FRAME_COUNT = 160;
// How many frame requests may be in flight at once. Keeps the network free
// for fonts / page assets instead of firing 159 requests simultaneously.
const LOAD_CONCURRENCY = 8;

const currentFrame = (index: number) =>
  `/sequence-webp/ezgif-frame-${index.toString().padStart(3, "0")}.webp`;

const clampIndex = (value: number) =>
  Math.min(Math.max(Math.floor(value) - 1, 0), FRAME_COUNT - 1);

function loadFrame(index: number): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.src = currentFrame(index);
    // decode() ensures the bitmap is ready so the first draw doesn't stall the main thread
    img
      .decode()
      .then(() => resolve(img))
      .catch(() => (img.complete && img.naturalWidth ? resolve(img) : reject()));
  });
}

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Images array — slots filled progressively as frames load
  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(FRAME_COUNT).fill(null));
  const [isFirstFrameReady, setIsFirstFrameReady] = useState(false);

  // Scroll logic
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map scroll progress (0–1) to frame index (1–160)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, FRAME_COUNT]);

  // ── Progressive image loader ──────────────────────────────────────────────
  useEffect(() => {
    let cancelled = false;
    const images = imagesRef.current;

    const loadRest = async () => {
      let next = 2;
      const worker = async () => {
        while (!cancelled && next <= FRAME_COUNT) {
          const i = next++;
          try {
            const img = await loadFrame(i);
            if (!cancelled) images[i - 1] = img;
          } catch {
            /* skip a failed frame; the renderer falls back to the nearest loaded one */
          }
        }
      };
      await Promise.all(Array.from({ length: LOAD_CONCURRENCY }, worker));
    };

    // Load frame 1 first → show hero immediately, then stream the rest
    loadFrame(1)
      .then((first) => {
        if (cancelled) return;
        images[0] = first;
        setIsFirstFrameReady(true);
        loadRest();
      })
      .catch(() => {
        if (!cancelled) setIsFirstFrameReady(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // ── Canvas rendering ──────────────────────────────────────────────────────
  useEffect(() => {
    if (!isFirstFrameReady) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const images = imagesRef.current;
    let lastDrawn: HTMLImageElement | null = null;
    let rafId = 0;

    // Resizing a canvas resets its context, so only do it when the viewport changes
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      lastDrawn = null; // force a redraw at the new size
    };

    const findImage = (idx: number) => {
      // Walk back to nearest loaded frame if this one isn't ready yet
      for (let k = idx; k >= 0; k--) {
        if (images[k]) return images[k];
      }
      return null;
    };

    const draw = () => {
      rafId = 0;
      const img = findImage(clampIndex(frameIndex.get()));
      if (!img || img === lastDrawn) return; // nothing new to paint
      lastDrawn = img;

      const ratio = Math.max(canvas.width / img.width, canvas.height / img.height);
      const cx = (canvas.width - img.width * ratio) / 2;
      const cy = (canvas.height - img.height * ratio) / 2;

      ctx.fillStyle = "#121212";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, img.width, img.height, cx, cy, img.width * ratio, img.height * ratio);
    };

    // Coalesce many scroll events into at most one draw per animation frame
    const scheduleDraw = () => {
      if (!rafId) rafId = requestAnimationFrame(draw);
    };

    resizeCanvas();
    draw();

    const handleResize = () => {
      resizeCanvas();
      scheduleDraw();
    };
    window.addEventListener("resize", handleResize);
    const unsubscribe = frameIndex.on("change", scheduleDraw);

    return () => {
      window.removeEventListener("resize", handleResize);
      unsubscribe();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isFirstFrameReady, frameIndex]);

  return (
    <div ref={containerRef} className="relative w-full" style={{ height: "500vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">

        {/* Top Header */}
        <Header />

        {/* Loading overlay — only shown until frame 1 is painted */}
        {!isFirstFrameReady && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#121212] z-50 text-white/50">
            <span className="animate-pulse tracking-widest text-sm uppercase">Loading…</span>
          </div>
        )}

        <canvas
          ref={canvasRef}
          aria-label="Animated hero sequence"
          role="img"
          className="absolute inset-0 w-full h-full object-cover z-0 block"
        />

        {/* Overlay text on top of canvas */}
        <Overlay scrollYProgress={scrollYProgress} />
      </div>
    </div>
  );
}
