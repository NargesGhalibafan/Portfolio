"use client";

import {useEffect, useRef, type ReactNode} from "react";
import Image from "next/image";
import {hardwarePath, type DeviceStory} from "./device-story";

type SceneControls = {wake: () => void; dispose: () => void};

export function PortfolioWorld({story, children}: {story: DeviceStory; children: ReactNode}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const surface = surfaceRef.current;
    if (!root || !surface) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const chapters = Array.from(root.querySelectorAll<HTMLElement>("[data-world-chapter]"));
    const sceneStops: number[] = [];
    let scene: SceneControls | undefined;
    let generation = 0;
    let frame = 0;
    let sceneProgress = 0;
    let lastScrollTime = -Infinity;

    function measure() {
      const viewport = window.innerHeight;
      const bottom = document.documentElement.scrollHeight - viewport;
      chapters.forEach((element, index) => {
        const previous = sceneStops[index - 1] ?? -1;
        const entry = element.getBoundingClientRect().top + window.scrollY - viewport * 0.39;
        sceneStops[index] = index === 0 ? 0 : Math.max(previous + 1, Math.min(entry, bottom));
      });
      paint();
    }

    function paint() {
      const scroll = Math.max(0, window.scrollY);
      const next = sceneStops.findIndex(stop => scroll < stop);
      const previous = next - 1;
      sceneProgress = next > 0
        ? previous + (scroll - sceneStops[previous]) / (sceneStops[next] - sceneStops[previous])
        : Math.max(0, sceneStops.length - 1);

      if (!root) return;
      const opening = Math.min(1, sceneProgress);
      const inStudio = Math.min(1, Math.max(0, (sceneProgress - 0.49) / 0.225));
      root.style.setProperty("--story-progress", String(opening));
      root.style.setProperty("--studio", String(inStudio));
      root.style.setProperty("--work-light", String(Math.min(1, Math.max(0, (sceneProgress - 0.8) * 2.5))));
      root.style.setProperty("--about-light", String(Math.min(1, Math.max(0, sceneProgress - 1))));
      root.style.setProperty("--contact-light", String(Math.min(1, Math.max(0, sceneProgress - 2))));
      root.dataset.storyPhase = opening >= 0.925 ? "design" : opening >= 0.62 ? "sketch" : "brief";
      root.dataset.briefs = String([0.105, 0.235, 0.36].filter(threshold => opening >= threshold).length);
      scene?.wake();
    }

    function queuePaint() {
      lastScrollTime = performance.now();
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        paint();
      });
    }

    function updateMotion() {
      const current = ++generation;
      scene?.dispose();
      scene = undefined;
      if (motion.matches) return;
      void import("./device-scene").then(async ({mountDeviceScene}) => {
        if (generation !== current || !surface) return;
        const loaded = await mountDeviceScene(
          surface, story, () => sceneProgress, () => performance.now() - lastScrollTime < 120, () => generation === current
        );
        if (generation === current) scene = loaded;
        else loaded?.dispose();
      }).catch(() => {
        // Preserve the HTML device illustration when WebGL is unavailable.
      });
    }

    const layoutObserver = new ResizeObserver(measure);
    chapters.forEach(chapter => layoutObserver.observe(chapter));
    layoutObserver.observe(root);
    window.addEventListener("scroll", queuePaint, {passive: true});
    window.addEventListener("resize", measure);
    motion.addEventListener("change", updateMotion);
    measure();
    updateMotion();

    return () => {
      generation++;
      scene?.dispose();
      cancelAnimationFrame(frame);
      layoutObserver.disconnect();
      window.removeEventListener("scroll", queuePaint);
      window.removeEventListener("resize", measure);
      motion.removeEventListener("change", updateMotion);
    };
  }, [story]);

  return (
    <div className="landing-world" ref={rootRef}>
      <div className="world-backdrop" aria-hidden="true">
        <div className="world-light world-light-work" />
        <div className="world-light world-light-about" />
        <div className="world-light world-light-contact" />
        <div className="world-devices" ref={surfaceRef}>
          <div className="world-device-fallback">
            <div className="fallback-laptop">
              <div className="fallback-inbox">
                <p>{story.inbox}</p>
                <ol>
                  {story.briefs.map((brief, index) => (
                    <li key={brief}><strong>{story.senders[index]}</strong>{brief}</li>
                  ))}
                </ol>
              </div>
              <Image className="fallback-keyboard" src={`${hardwarePath}/macbook-m4-keyboard.webp`} width={1210} height={856} sizes="(max-width: 750px) 90vw, 45vw" alt="" />
            </div>
            <div className="fallback-tablet">
              <Image className="fallback-tablet-photo" src={`${hardwarePath}/ipad-pro-product.webp`} width={935} height={333} sizes="(max-width: 750px) 86vw, 48vw" alt="" />
              <Image className="fallback-pencil" src={`${hardwarePath}/apple-pencil-pro.webp`} width={56} height={1113} sizes="20px" alt="" />
            </div>
          </div>
        </div>
        <div className="world-vignette" />
      </div>
      {children}
    </div>
  );
}
