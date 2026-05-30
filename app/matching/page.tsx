"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ListChecks } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { ClawMachine } from "@/components/ClawMachine";
import { useHackathonState } from "@/lib/use-hackathon-state";

export default function MatchingPage() {
  const router = useRouter();
  const { runMatching, participants } = useHackathonState();
  const [progress, setProgress] = useState(18);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const marks = [34, 51, 66, 82, 100];
    const timers = marks.map((mark, index) =>
      window.setTimeout(() => {
        setProgress(mark);
        if (mark === 100) {
          runMatching();
          setFinished(true);
        }
      }, 700 + index * 650)
    );

    const go = window.setTimeout(() => {
      router.push("/results");
    }, 4600);

    return () => {
      timers.forEach(window.clearTimeout);
      window.clearTimeout(go);
    };
  }, [router, runMatching]);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-surface-dark py-12 text-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-brand-indigo/30 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-brand-red/25 blur-[120px]" />
      </div>

      <header className="fixed left-0 top-0 z-50 h-16 w-full border-b border-white/10 bg-surface-dark/70 backdrop-blur-md">
        <div className="page-shell flex h-full items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              aria-label="관리자 페이지로 돌아가기"
              className="focus-ring flex h-10 w-10 items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              <ArrowLeft size={21} />
            </Link>
            <BrandMark inverted />
          </div>
          <div className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-black text-white/70">
            {participants.length}명 분석 중
          </div>
        </div>
      </header>

      <div className="relative z-10 pt-12">
        <ClawMachine progress={progress} />
        <div className="mt-8 flex justify-center">
          <Link
            href="/results"
            onClick={() => runMatching()}
            className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-green px-6 py-3 font-black text-brand-navy shadow-ambient transition hover:brightness-95"
          >
            <ListChecks size={18} />
            {finished ? "결과 보기" : "바로 결과 보기"}
          </Link>
        </div>
      </div>
    </div>
  );
}
