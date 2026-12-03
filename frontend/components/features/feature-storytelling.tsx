import { CheckSquare, FileText, Calendar, FolderOpen, MessageSquare } from "lucide-react";
import { PipMascot } from "@/components/illustrations/pip-mascot";

const features = [
  {
    id: "tasks",
    tag: "Tasks",
    title: "Turn intentions into action.",
    description:
      "Capture assignments, set priorities, and check off completed work—synced per user in MongoDB Atlas.",
    icon: CheckSquare,
    accent: "bg-[#FACC15]",
    preview: ["[x] Finish FastAPI schemas", "[ ] Review CS301 slides", "[ ] Submit lab report"],
  },
  {
    id: "notes",
    tag: "Notes",
    title: "Give your ideas a home.",
    description:
      "Write structured lecture notes, tag topics, and search across everything instantly.",
    icon: FileText,
    accent: "bg-white",
    preview: ["OS Lecture 04 — Deadlocks", "Tags: #os #midterm", "4 key conditions summarized"],
  },
  {
    id: "calendar",
    tag: "Calendar",
    title: "Never lose track of what's next.",
    description:
      "Track lab sessions, project demos, and exam deadlines in one chronological timeline.",
    icon: Calendar,
    accent: "bg-[#BAE6FD]",
    preview: ["Dec 02 · 14:00 · GDG Workshop", "Dec 05 · 09:30 · DBMS Lab", "Dec 10 · 10:00 · Final Viva"],
  },
  {
    id: "documents",
    tag: "Documents",
    title: "Everything you need, within reach.",
    description:
      "Upload PDFs, TXT, and Markdown files directly into your workspace—ready for Day 2 RAG indexing.",
    icon: FolderOpen,
    accent: "bg-[#F3EDE2]",
    preview: ["Syllabus_2026.pdf (1.2 MB)", "FastAPI_Notes.md (48 KB)", "Status: Uploaded & Ready"],
  },
  {
    id: "ai",
    tag: "AI Assistant",
    title: "Think, explore and understand.",
    description:
      "Ask questions in plain English inside the same workspace where your tasks, notes, and files live.",
    icon: MessageSquare,
    accent: "bg-[#FACC15]",
    preview: ["You: Summarize my OS notes", "Pip: Here are the 4 deadlock conditions..."],
  },
];

export function FeatureStorytelling() {
  return (
    <section id="features" className="border-b border-[#161B26]/15 bg-[#FAF7F2] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 space-y-14">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#F97316]">
            Meet Your New Workspace
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#161B26]">
            Five tools. One calm rhythm.
          </h2>
        </div>

        <div className="space-y-8">
          {features.map((f, idx) => {
            const Icon = f.icon;
            const reversed = idx % 2 === 1;
            return (
              <div
                key={f.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-2xl border-2 border-[#161B26] bg-white p-6 sm:p-8 shadow-[4px_4px_0_#161B26]"
              >
                <div className={`lg:col-span-6 space-y-3 ${reversed ? "lg:order-2" : ""}`}>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#161B26] bg-[#F3EDE2] px-3 py-1 text-xs font-semibold">
                    <Icon className="h-3.5 w-3.5 text-[#F97316]" />
                    <span>{f.tag}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#161B26]">{f.title}</h3>
                  <p className="text-sm sm:text-base text-[#4A5264] leading-relaxed">
                    {f.description}
                  </p>
                </div>

                <div className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}>
                  <div
                    className={`rounded-xl border-2 border-[#161B26] ${f.accent} p-4 sm:p-5 shadow-[3px_3px_0_#161B26] flex items-center justify-between gap-4`}
                  >
                    <ul className="space-y-2 text-xs sm:text-sm font-mono text-[#161B26]">
                      {f.preview.map((line) => (
                        <li key={line} className="rounded bg-white/80 px-2.5 py-1.5 border border-[#161B26]/20">
                          {line}
                        </li>
                      ))}
                    </ul>
                    <PipMascot mood="confident" size={64} className="shrink-0 hidden sm:block" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
