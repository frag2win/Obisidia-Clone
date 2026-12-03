"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { PipMascot } from "@/components/illustrations/pip-mascot";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

export function HeroScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const scrollProgress = useScrollProgress(sectionRef, reducedMotion);

  // Cursor-reactive parallax via CSS custom properties (no React re-renders)
  useEffect(() => {
    if (reducedMotion) return;
    const stage = stageRef.current;
    if (!stage) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const apply = () => {
      rafId = 0;
      stage.style.setProperty("--px", targetX.toFixed(3));
      stage.style.setProperty("--py", targetY.toFixed(3));
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = stage.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (!rafId) rafId = window.requestAnimationFrame(apply);
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = window.requestAnimationFrame(apply);
    };

    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerleave", onPointerLeave, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reducedMotion]);

  const scatterScale = 1 - scrollProgress * 0.08;
  const scatterLift = scrollProgress * -24;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#FAF7F2] text-[#161B26] border-b border-[#161B26]/15"
    >
      {/* Subtle paper grain overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(#161B26 0.75px, transparent 0.75px)",
          backgroundSize: "14px 14px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8 pt-12 pb-16 sm:pt-20 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Editorial Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#161B26] bg-[#F3EDE2] px-3.5 py-1 text-xs font-semibold tracking-wide uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#F97316]" />
              <span>Personal Academic Workspace</span>
            </div>

            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]"
            >
              Your academic life.
              <span className="block text-[#F97316] mt-1">One workspace.</span>
            </h1>

            <p className="max-w-lg text-base sm:text-lg text-[#4A5264] leading-relaxed">
              Tasks, notes, deadlines and AI assistance. Everything you need to
              stay organized, learn better and build more.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/auth"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#161B26] bg-[#F97316] px-5 py-3 text-sm sm:text-base font-semibold text-white shadow-[3px_3px_0_#161B26] transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#scene-02-preview"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#161B26] bg-white px-5 py-3 text-sm sm:text-base font-semibold text-[#161B26] shadow-[3px_3px_0_#161B26] transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Explore the Workspace
              </a>
            </div>
          </div>

          {/* Illustrated Desk Scene (SVG + Paper Cutouts + Pip) */}
          <div className="lg:col-span-6">
            <div
              ref={stageRef}
              className="relative mx-auto max-w-lg rounded-2xl border-2 border-[#161B26] bg-[#F3EDE2] p-5 sm:p-8 shadow-[6px_6px_0_#161B26]"
              style={
                {
                  "--px": "0",
                  "--py": "0",
                  transform: reducedMotion
                    ? undefined
                    : `translate3d(0, ${scatterLift}px, 0) scale(${scatterScale})`,
                  transition: reducedMotion ? undefined : "transform 120ms linear",
                } as React.CSSProperties
              }
            >
              {/* Floating Sticky Note (Top Left) */}
              <div
                aria-hidden="true"
                className="absolute -top-4 -left-3 sm:-left-5 w-28 rounded-md border-2 border-[#161B26] bg-[#FACC15] p-2.5 text-[11px] font-semibold shadow-[3px_3px_0_#161B26]"
                style={{
                  transform: reducedMotion
                    ? "rotate(-6deg)"
                    : "translate3d(calc(var(--px) * -10px), calc(var(--py) * -8px), 0) rotate(-6deg)",
                }}
              >
                <div>Lab Report</div>
                <div className="text-[10px] font-normal opacity-80">Due 5:00 PM</div>
              </div>

              {/* Floating PDF Sheet (Top Right) */}
              <div
                aria-hidden="true"
                className="absolute -top-5 right-3 sm:right-6 w-28 rounded-md border-2 border-[#161B26] bg-[#BAE6FD] p-2.5 text-[11px] font-semibold shadow-[3px_3px_0_#161B26]"
                style={{
                  transform: reducedMotion
                    ? "rotate(5deg)"
                    : "translate3d(calc(var(--px) * 12px), calc(var(--py) * -10px), 0) rotate(5deg)",
                }}
              >
                <div>CS301_Notes.pdf</div>
                <div className="text-[10px] font-normal opacity-80">14 pages</div>
              </div>

              {/* Desk Composition */}
              <div className="relative flex flex-col items-center pt-6 pb-2">
                {/* Pip Mascot */}
                <div
                  style={{
                    transform: reducedMotion
                      ? undefined
                      : "translate3d(calc(var(--px) * 8px), calc(var(--py) * 6px), 0)",
                  }}
                >
                  <PipMascot
                    mood={scrollProgress > 0.35 ? "transforming" : "overwhelmed"}
                    size={128}
                  />
                </div>

                {/* Illustrated Desk & Laptop */}
                <svg
                  viewBox="0 0 360 120"
                  className="w-full max-w-sm mt-2"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="Illustrated student desk with laptop, notebook, and calendar"
                >
                  {/* Desk surface */}
                  <rect
                    x="12"
                    y="76"
                    width="336"
                    height="24"
                    rx="6"
                    fill="#FFFFFF"
                    stroke="#161B26"
                    strokeWidth="2.5"
                  />
                  {/* Notebook on left */}
                  <rect
                    x="32"
                    y="52"
                    width="64"
                    height="24"
                    rx="3"
                    fill="#FACC15"
                    stroke="#161B26"
                    strokeWidth="2.5"
                  />
                  <line x1="42" y1="60" x2="86" y2="60" stroke="#161B26" strokeWidth="2" />
                  <line x1="42" y1="68" x2="74" y2="68" stroke="#161B26" strokeWidth="2" />

                  {/* Laptop in center */}
                  <rect
                    x="124"
                    y="20"
                    width="112"
                    height="56"
                    rx="6"
                    fill="#161B26"
                  />
                  <rect
                    x="130"
                    y="26"
                    width="100"
                    height="44"
                    rx="3"
                    fill="#FAF7F2"
                  />
                  <rect x="138" y="34" width="38" height="6" rx="2" fill="#F97316" />
                  <rect x="138" y="45" width="84" height="4" rx="2" fill="#CBD5E1" />
                  <rect x="138" y="53" width="66" height="4" rx="2" fill="#CBD5E1" />
                  <path
                    d="M112 76 H248 L256 82 H104 L112 76Z"
                    fill="#94A3B8"
                    stroke="#161B26"
                    strokeWidth="2"
                  />

                  {/* Calendar card on right */}
                  <rect
                    x="266"
                    y="40"
                    width="58"
                    height="36"
                    rx="4"
                    fill="#BAE6FD"
                    stroke="#161B26"
                    strokeWidth="2.5"
                  />
                  <rect x="266" y="40" width="58" height="12" rx="3" fill="#F97316" stroke="#161B26" strokeWidth="2" />
                  <text x="295" y="68" textAnchor="middle" fill="#161B26" fontSize="13" fontWeight="700">
                    DEC 2
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
