"use client";

import { useRef } from "react";
import { CheckSquare, FileText, Calendar, FolderOpen, MessageSquare } from "lucide-react";
import { PipMascot } from "@/components/illustrations/pip-mascot";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

const scatteredApps = [
  { label: "Tasks App", detail: "4 overdue items", icon: CheckSquare, bg: "bg-[#FACC15]", x: -120, y: -40, rot: -8 },
  { label: "Lecture Notes", detail: "12 untitled docs", icon: FileText, bg: "bg-white", x: 110, y: -50, rot: 7 },
  { label: "Calendar", detail: "Lab exam Friday", icon: Calendar, bg: "bg-[#BAE6FD]", x: -130, y: 50, rot: 6 },
  { label: "PDF Folder", detail: "CS301_final_v2.pdf", icon: FolderOpen, bg: "bg-[#F3EDE2]", x: 120, y: 45, rot: -6 },
  { label: "AI Chat", detail: "Lost context", icon: MessageSquare, bg: "bg-white", x: 0, y: 85, rot: 3 },
];

export function ProblemTransformation() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const progress = useScrollProgress(sectionRef, reducedMotion);

  const converge = reducedMotion ? 1 : progress;
  const pipMood =
    progress < 0.35 ? "overwhelmed" : progress < 0.75 ? "transforming" : "confident";

  return (
    <section
      id="scene-02-preview"
      ref={sectionRef}
      className="border-b border-[#161B26]/15 bg-[#F3EDE2] py-20 sm:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8 space-y-20">
        {/* Scene 02 — The Problem */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#F97316]">
            The Problem
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#161B26]">
            Your work is everywhere.
            <span className="block text-[#4A5264]">Your focus shouldn&apos;t be.</span>
          </h2>
          <p className="text-base text-[#4A5264]">
            Tasks in one tab, lecture notes in another, deadlines in a calendar, PDFs in folders,
            and AI chats with zero context.
          </p>
        </div>

        {/* Scene 03 — The Transformation (Scroll-controlled convergence) */}
        <div className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#F97316]">
              The Transformation
            </p>
            <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#161B26]">
              What if everything worked together?
            </h3>
          </div>

          <div className="relative mx-auto max-w-3xl rounded-2xl border-2 border-[#161B26] bg-[#FAF7F2] p-6 sm:p-10 shadow-[6px_6px_0_#161B26]">
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3 items-center">
              {scatteredApps.map((app) => {
                const Icon = app.icon;
                const factor = 1 - converge;
                const tx = app.x * factor * 0.35;
                const ty = app.y * factor * 0.35;
                const rot = app.rot * factor;
                return (
                  <div
                    key={app.label}
                    className={`rounded-xl border-2 border-[#161B26] ${app.bg} p-3 shadow-[3px_3px_0_#161B26] transition-transform duration-150`}
                    style={{
                      transform: reducedMotion
                        ? undefined
                        : `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg)`,
                    }}
                  >
                    <Icon className="h-4 w-4 text-[#161B26] mb-1.5" />
                    <div className="text-xs font-bold text-[#161B26]">{app.label}</div>
                    <div className="text-[11px] text-[#4A5264]">{app.detail}</div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col items-center gap-2">
              <PipMascot mood={pipMood} size={96} />
              <span className="text-xs font-semibold text-[#4A5264]">
                {pipMood === "overwhelmed"
                  ? "Scroll to bring everything together..."
                  : pipMood === "transforming"
                  ? "Gathering your workspace..."
                  : "One unified workspace."}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
