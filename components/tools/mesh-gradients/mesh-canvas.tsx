"use client";

import { useEffect, useRef } from "react";
import type { MeshSettings } from "./model";
import { createMeshRenderer } from "./shader";

export interface MeshCanvasApi {
  /** Renders the current frame and returns it as a PNG data URL. */
  snapshot: () => string | null;
}

interface MeshCanvasProps {
  settings: MeshSettings;
  /** Run the animation loop; when false a single frame is drawn per change. */
  playing: boolean;
  /** Called once if WebGL or the shader is unavailable. */
  onUnsupported: () => void;
  /** Receives the imperative snapshot API while mounted. */
  apiRef: React.RefObject<MeshCanvasApi | null>;
}

/**
 * Full-size WebGL mesh gradient. Creates its own canvas per mount (so a
 * StrictMode remount never reuses a lost context), follows its container's
 * size with a devicePixelRatio capped at 2, and stops drawing when scrolled
 * off-screen or when the tab is hidden.
 */
export function MeshCanvas({
  settings,
  playing,
  onUnsupported,
  apiRef,
}: MeshCanvasProps): React.ReactElement {
  const hostRef = useRef<HTMLDivElement>(null);
  const latest = useRef({ settings, playing });
  const kick = useRef<() => void>(() => {});
  const failed = useRef(onUnsupported);

  useEffect(() => {
    latest.current = { settings, playing };
    failed.current = onUnsupported;
    kick.current();
  }, [settings, playing, onUnsupported]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const canvas = document.createElement("canvas");
    canvas.className = "absolute inset-0 block size-full";
    host.appendChild(canvas);
    const renderer = createMeshRenderer(canvas);
    if (!renderer) {
      canvas.remove();
      failed.current();
      return;
    }

    let time = 0;
    let last = 0;
    let frame = 0;
    let inView = true;

    const tick = (now: number): void => {
      frame = 0;
      const { settings: s, playing: run } = latest.current;
      if (run) {
        if (last) time += ((now - last) / 1000) * s.speed;
        last = now;
      } else {
        last = 0;
      }
      renderer.draw(s, time);
      if (run && inView && !document.hidden) {
        frame = requestAnimationFrame(tick);
      } else {
        last = 0;
      }
    };
    const start = (): void => {
      if (!frame && inView && !document.hidden) {
        frame = requestAnimationFrame(tick);
      }
    };
    kick.current = start;

    apiRef.current = {
      snapshot: () => {
        renderer.draw(latest.current.settings, time);
        try {
          return canvas.toDataURL("image/png");
        } catch {
          return null;
        }
      },
    };

    const resize = (): void => {
      renderer.resize(host.clientWidth, host.clientHeight);
      start();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const io = new IntersectionObserver(([entry]) => {
      inView = entry?.isIntersecting ?? true;
      start();
    });
    io.observe(host);
    document.addEventListener("visibilitychange", start);
    resize();

    return () => {
      cancelAnimationFrame(frame);
      kick.current = () => {};
      apiRef.current = null;
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", start);
      renderer.dispose();
      canvas.remove();
    };
  }, [apiRef]);

  return <div ref={hostRef} aria-hidden className="absolute inset-0" />;
}
