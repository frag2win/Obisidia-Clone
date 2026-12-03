import Link from "next/link";
import { PipMascot } from "@/components/illustrations/pip-mascot";

export function LandingNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#161B26]/15 bg-[#FAF7F2]/95 backdrop-blur-xs">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
        <Link href="/landing" className="flex items-center gap-2.5">
          <PipMascot mood="confident" size={30} />
          <span className="font-bold tracking-tight text-[#161B26] text-base sm:text-lg">
            Expert Assistant
          </span>
        </Link>

        <nav className="flex items-center gap-3 sm:gap-6 text-sm font-medium text-[#161B26]">
          <a
            href="#scene-02-preview"
            className="hidden sm:inline-block hover:text-[#F97316] transition-colors"
          >
            Story
          </a>
          <Link href="/" className="hidden sm:inline-block hover:text-[#F97316] transition-colors">
            Workspace
          </Link>
          <Link href="/auth" className="hover:text-[#F97316] transition-colors">
            Sign In
          </Link>
          <Link
            href="/auth"
            className="rounded-lg border-2 border-[#161B26] bg-[#F97316] px-3.5 py-1.5 text-sm font-semibold text-white shadow-[2px_2px_0_#161B26] transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Get Started
          </Link>
        </nav>
      </div>
    </header>
  );
}
