"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FileText, Sparkles } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { CalendarEvent, Task } from "@/types/workspace";

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([
      apiFetch<Task[]>("/api/tasks"),
      apiFetch<CalendarEvent[]>("/api/events"),
    ]).then(([tRes, eRes]) => {
      if (tRes.status === "fulfilled") setTasks(tRes.value);
      if (eRes.status === "fulfilled") setEvents(eRes.value);
      setLoading(false);
    });
  }, []);

  async function toggleTask(task: Task) {
    const nextStatus = task.status === "done" ? "todo" : "done";
    try {
      const updated = await apiFetch<Task>(`/api/tasks/${task.id}`, {
        method: "PATCH",
        body: JSON.stringify({ status: nextStatus }),
      });
      setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
    } catch {
      // ignore if unauthenticated
    }
  }

  const visibleTasks = tasks.slice(0, 4);
  const completedCount = visibleTasks.filter((t) => t.status === "done").length;
  const pct = visibleTasks.length
    ? Math.round((completedCount / visibleTasks.length) * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-[#1E242B]/12 bg-[#D7E2D8] p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full bg-[#F5D6A0]/80"
        />
        <div className="relative space-y-1.5">
          <div className="text-[10px] font-semibold uppercase tracking-widest text-[#4E6351]">
            A gentler way to get things done
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#1E242B]">
            Find your focus.
          </h1>
          <p className="text-sm text-[#4A5550]">
            Your plans, notes and next steps — gathered in one quiet place.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Today's focus */}
        <section className="lg:col-span-7 rounded-2xl border border-[#1E242B]/12 bg-[#FFFDF9] p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-lg font-semibold text-[#1E242B]">
              Today&apos;s focus
            </h2>
            <Link
              href="/tasks"
              className="text-xs font-medium text-[#6B7280] hover:text-[#1E242B] underline"
            >
              View all tasks ↗
            </Link>
          </div>

          {loading ? (
            <p className="text-sm text-[#6B7280] py-4">Loading tasks...</p>
          ) : visibleTasks.length === 0 ? (
            <div className="py-6 text-sm text-[#6B7280]">
              No tasks yet.{" "}
              <Link href="/tasks" className="font-medium text-[#1E242B] underline">
                Add your first task
              </Link>
              .
            </div>
          ) : (
            <>
              <ul className="divide-y divide-[#1E242B]/10">
                {visibleTasks.map((task) => {
                  const done = task.status === "done";
                  return (
                    <li key={task.id} className="flex items-center justify-between gap-3 py-3.5">
                      <label className="flex items-center gap-3 cursor-pointer min-w-0">
                        <input
                          type="checkbox"
                          checked={done}
                          onChange={() => toggleTask(task)}
                          className="h-4 w-4 rounded border-[#1E242B]/30 accent-[#5B7A5E]"
                        />
                        <span
                          className={`text-sm truncate ${
                            done ? "line-through text-[#9CA3AF]" : "text-[#1E242B]"
                          }`}
                        >
                          {task.title}
                        </span>
                      </label>
                      <span className="shrink-0 text-[11px] font-medium uppercase tracking-wider text-[#B87A56]">
                        {task.priority}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 pt-3 border-t border-[#1E242B]/10 flex items-center justify-between gap-4">
                <span className="text-xs text-[#6B7280]">
                  {completedCount} of {visibleTasks.length} completed
                </span>
                <div className="h-1.5 w-32 rounded-full bg-[#E8E2D5] overflow-hidden">
                  <div
                    className="h-full bg-[#5B7A5E] transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </>
          )}
        </section>

        {/* Right column: Coming up + Pick up where you left off */}
        <div className="lg:col-span-5 space-y-6">
          <section className="rounded-2xl border border-[#1E242B]/12 bg-[#FFFDF9] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-lg font-semibold text-[#1E242B]">
                Coming up
              </h2>
              <Link
                href="/events"
                className="text-xs font-medium text-[#6B7280] hover:text-[#1E242B] underline"
              >
                Calendar ↗
              </Link>
            </div>

            {loading ? (
              <p className="text-sm text-[#6B7280] py-4">Loading events...</p>
            ) : events.length === 0 ? (
              <div className="py-6 text-sm text-[#6B7280]">
                No upcoming events.{" "}
                <Link href="/events" className="font-medium text-[#1E242B] underline">
                  Schedule one
                </Link>
                .
              </div>
            ) : (
              <div className="space-y-3">
                {events.slice(0, 3).map((ev, idx) => {
                  const styles = [
                    "border-[#5B7A5E] bg-[#E5ECE4]",
                    "border-[#B87A56] bg-[#F3E3D8]",
                    "border-[#6E8CA0] bg-[#E3ECF2]",
                  ];
                  return (
                    <div
                      key={ev.id}
                      className={`rounded-r-lg border-l-4 p-3.5 ${styles[idx % 3]}`}
                    >
                      <div className="text-sm font-semibold text-[#1E242B]">{ev.title}</div>
                      <div className="text-xs text-[#5C6470] mt-0.5">
                        {new Date(ev.starts_at).toLocaleString()}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-[#1E242B]/12 bg-[#FFFDF9] p-6">
            <h2 className="font-serif text-lg font-semibold text-[#1E242B] mb-4">
              Pick up where you left off
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/notes"
                className="rounded-xl border border-[#1E242B]/12 bg-[#FAF7F2] p-3.5 hover:bg-[#F2EDE3] transition-colors"
              >
                <FileText className="h-4 w-4 text-[#5B7A5E] mb-2" />
                <div className="text-sm font-semibold text-[#1E242B]">Notes</div>
                <div className="text-[11px] text-[#6B7280]">Keep ideas close</div>
              </Link>
              <Link
                href="/chat"
                className="rounded-xl border border-[#1E242B]/12 bg-[#FAF7F2] p-3.5 hover:bg-[#F2EDE3] transition-colors"
              >
                <Sparkles className="h-4 w-4 text-[#5B7A5E] mb-2" />
                <div className="text-sm font-semibold text-[#1E242B]">Ask AI</div>
                <div className="text-[11px] text-[#6B7280]">Think it through</div>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
