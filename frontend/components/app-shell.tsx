"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CheckSquare,
  FileText,
  Calendar,
  MessageSquare,
  Settings,
  User as UserIcon,
} from "lucide-react";

const workspaceNav = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/tasks", label: "Tasks", icon: CheckSquare },
  { href: "/notes", label: "Notes", icon: FileText },
  { href: "/events", label: "Calendar", icon: Calendar },
  { href: "/chat", label: "AI Assistant", icon: MessageSquare },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname?.startsWith("/landing") || pathname?.startsWith("/auth")) {
    return <>{children}</>;
  }

  const sectionName =
    pathname === "/"
      ? "overview"
      : pathname.replace("/", "").split("/")[0] || "overview";

  return (
    <div className="min-h-screen flex bg-[#FAF7F2] text-[#1E242B]">
      <aside className="hidden md:flex w-64 flex-col justify-between border-r border-[#1E242B]/10 bg-[#F2EDE3] p-5">
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-2.5 px-1">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#DCE5DC] border border-[#1E242B]/15 font-serif text-sm font-bold text-[#1E242B]">
              ✳
            </span>
            <div>
              <div className="font-serif text-base font-bold leading-tight text-[#1E242B]">
                Expert Assistant
              </div>
              <div className="text-[10px] tracking-widest uppercase text-[#6B7280]">
                Personal Workspace
              </div>
            </div>
          </Link>

          <div className="space-y-1">
            <div className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-widest text-[#8A909A]">
              Workspace
            </div>
            <nav className="flex flex-col gap-1">
              {workspaceNav.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#DCE5DC] text-[#1E242B] font-semibold"
                        : "text-[#5C6470] hover:bg-[#E8E2D5] hover:text-[#1E242B]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="space-y-1">
            <div className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-widest text-[#8A909A]">
              Personal
            </div>
            <Link
              href="/settings"
              className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                pathname === "/settings"
                  ? "bg-[#DCE5DC] text-[#1E242B] font-semibold"
                  : "text-[#5C6470] hover:bg-[#E8E2D5] hover:text-[#1E242B]"
              }`}
            >
              <Settings className="h-4 w-4" />
              Settings
            </Link>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-[#1E242B]/10 bg-[#EBE5D9] p-3.5">
            <div className="text-[10px] font-semibold uppercase tracking-widest text-[#6B7280]">
              A small reminder
            </div>
            <div className="font-serif text-sm font-bold text-[#1E242B] mt-1">
              One thing at a time.
            </div>
            <p className="text-[11px] text-[#5C6470] mt-1 leading-relaxed">
              Make a little progress. Let the rest wait its turn.
            </p>
          </div>

          <Link
            href="/auth"
            className="flex items-center gap-2.5 px-1 pt-2 border-t border-[#1E242B]/10 hover:opacity-80"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#DCE5DC] text-xs font-bold text-[#1E242B]">
              S
            </span>
            <div>
              <div className="text-xs font-semibold text-[#1E242B]">Student workspace</div>
              <div className="text-[11px] text-[#6B7280]">Personal account</div>
            </div>
          </Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 border-b border-[#1E242B]/10 bg-[#FAF7F2] px-5 md:px-10 flex items-center justify-between">
          <span className="font-mono text-xs text-[#6B7280]">
            workspace / {sectionName}
          </span>
          <div className="flex items-center gap-3">
            <Link href="/landing" className="text-xs text-[#6B7280] hover:text-[#1E242B]">
              Landing
            </Link>
            <Link
              href="/auth"
              className="grid h-8 w-8 place-items-center rounded-lg border border-[#1E242B]/15 bg-white text-[#1E242B] hover:bg-[#F2EDE3]"
              aria-label="Account"
            >
              <UserIcon className="h-4 w-4" />
            </Link>
          </div>
        </header>
        <main className="flex-1 p-5 md:p-8 max-w-5xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
