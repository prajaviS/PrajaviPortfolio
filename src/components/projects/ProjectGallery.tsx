"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";
import { loadGsap } from "@/lib/gsap";
import { useMediaQuery, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectScene from "./ProjectScene";

/**
 * Desktop: the section pins and the track scrolls horizontally (GSAP ScrollTrigger).
 * Mobile / tablet / reduced-motion: a native, swipeable scroll-snap row.
 */
export default function ProjectGallery() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const desktop = useMediaQuery("(min-width: 1024px)");
  const reduced = usePrefersReducedMotion();
  const pinned = desktop && !reduced;
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!pinned) return;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track) return;

    let cleanup = () => {};
    let cancelled = false;

    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return;
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const ctx = gsap.context(() => {
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => setProgress(self.progress),
          },
        });
      }, pin);
      cleanup = () => {
        ctx.revert();
        ScrollTrigger.refresh();
      };
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [pinned]);

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative">
      <div
        ref={pinRef}
        className={pinned ? "flex h-screen flex-col justify-center overflow-hidden py-10" : "py-28 sm:py-36"}
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            id="projects-title"
            index="04"
            eyebrow="Projects"
            title={
              <>
                Three builds, <span className="text-gradient">three layers</span>.
              </>
            }
            className={pinned ? "!mb-6 lg:!mb-8" : undefined}
          />
        </div>

        <div
          ref={trackRef}
          className={
            pinned
              ? "flex w-max gap-8 px-12 will-change-transform"
              : "hide-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 sm:px-8"
          }
          {...(!pinned ? { role: "region", "aria-label": "Projects, scroll horizontally", tabIndex: 0 } : {})}
        >
          {projects.map((p) => (
            <div key={p.id} className="snap-center">
              <ProjectScene project={p} />
            </div>
          ))}
        </div>

        {pinned && (
          <div aria-hidden className="mx-auto mt-6 h-px w-40 bg-white/10">
            <div
              className="h-px origin-left"
              style={{ background: "var(--accent)", transform: `scaleX(${progress})` }}
            />
          </div>
        )}
      </div>
    </section>
  );
}
