import Link from "next/link";
import {
  LayoutDashboard,
  CheckSquare,
  FileText,
  Calendar,
  MessageSquare,
  Settings,
  Sparkles,
} from "lucide-react";

const previewNav = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Tasks", icon: CheckSquare, active: false },
  { label: "Notes", icon: FileText, active: false },
  { label: "Calendar", icon: Calendar, active: false },
  { label: "AI Assistant", icon: MessageSquare, active: false },
  { label: "Settings", icon: Settings, active: false },
];

export function WorkspacePreview() {
  return (
    <section className="border-b border-[#161B26]/15 bg-[#F3EDE2] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#F97316]">
            Workspace Preview
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#161B26]">
            One workspace. A clearer way to work.
          </h2>
        </div>

        {/* Realistic AppShell + Dashboard Preview */}
        <div className="overflow-hidden rounded-2xl border-2 border-[#161B26] bg-white shadow-[6px_6px_0_#161B26]">
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Sidebar */}
            <aside className="md:col-span-3 border-b md:border-b-0 md:border-r border-[#161B26]/15 bg-slate-50 p-4 space-y-4">
              <div className="flex items-center gap-2 font-bold text-sm text-[#161B26]">
                <Sparkles className="h-4 w-4 text-blue-600" />
                <span>Expert Assistant</span>
              </div>
              <nav className="grid grid-cols-2 md:grid-cols-1 gap-1">
                {previewNav.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium ${
                        item.active ? "bg-blue-50 text-blue-700" : "text-slate-600"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </nav>
            </aside>

            {/* Main Dashboard Content */}
            <div className="md:col-span-9 p-6 space-y-6 bg-slate-50/50">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border bg-white p-4">
                <div>
                  <div className="font-bold text-base text-[#161B26]">
                    Welcome to Expert Assistant
                  </div>
                  <div className="text-xs text-slate-500">
                    Today&apos;s overview: 3 open tasks · 2 upcoming events · 4 notes
                  </div>
                </div>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors"
                >
                  Open Live App
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-xl border bg-white p-4">
                  <div className="text-xs font-medium text-slate-500">Open Tasks</div>
                  <div className="text-2xl font-bold mt-1">3</div>
                  <div className="text-[11px] text-slate-400 mt-1">Synced from FastAPI + MongoDB</div>
                </div>
                <div className="rounded-xl border bg-white p-4">
                  <div className="text-xs font-medium text-slate-500">Upcoming Events</div>
                  <div className="text-2xl font-bold mt-1">2</div>
                  <div className="text-[11px] text-slate-400 mt-1">Deadlines &amp; sessions</div>
                </div>
                <div className="rounded-xl border bg-white p-4">
                  <div className="text-xs font-medium text-slate-500">Recent Notes</div>
                  <div className="text-2xl font-bold mt-1">4</div>
                  <div className="text-[11px] text-slate-400 mt-1">Ready for Day 2 RAG</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
