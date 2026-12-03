import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PipMascot } from "@/components/illustrations/pip-mascot";

export function FinalCtaFooter() {
  return (
    <>
      <section className="bg-[#FAF7F2] py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-8 text-center space-y-6">
          <div className="flex justify-center">
            <PipMascot mood="confident" size={110} />
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#161B26]">
            Spend less time organizing.
            <span className="block text-[#F97316] mt-1">More time creating.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#4A5264] max-w-xl mx-auto">
            Bring your academic workflow together with Expert Assistant.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/auth"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[#161B26] bg-[#F97316] px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-[3px_3px_0_#161B26] transition-transform hover:-translate-y-0.5"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[#161B26] bg-white px-6 py-3 text-sm sm:text-base font-semibold text-[#161B26] shadow-[3px_3px_0_#161B26] transition-transform hover:-translate-y-0.5"
            >
              Explore Features
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#161B26]/15 bg-[#F3EDE2] py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4A5264]">
          <span className="font-semibold text-[#161B26]">
            Expert Assistant · GDG on Campus VCET
          </span>
          <div className="flex items-center gap-5">
            <Link href="/" className="hover:text-[#161B26]">Dashboard</Link>
            <Link href="/tasks" className="hover:text-[#161B26]">Tasks</Link>
            <Link href="/notes" className="hover:text-[#161B26]">Notes</Link>
            <Link href="/chat" className="hover:text-[#161B26]">AI Assistant</Link>
            <Link href="/auth" className="hover:text-[#161B26]">Account</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
