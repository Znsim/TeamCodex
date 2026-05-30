"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Check, RefreshCw, Share2, Sparkles } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { GeneratedImages } from "@/components/GeneratedImages";
import { TeamCard } from "@/components/TeamCard";
import { GhostButton, PrimaryButton } from "@/components/ui";
import { createMatchingResult } from "@/lib/matching";
import { useHackathonState } from "@/lib/use-hackathon-state";
import type { MatchingResult } from "@/lib/types";

export default function ResultsPage() {
  const { settings, participants, result, runMatching } = useHackathonState();
  const [visibleResult, setVisibleResult] = useState<MatchingResult | null>(result);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    if (result) {
      setVisibleResult(result);
      return;
    }
    setVisibleResult(createMatchingResult(participants, settings));
  }, [participants, result, settings]);

  const summary = useMemo(() => {
    const current = visibleResult;
    if (!current) {
      return { teamCount: 0, memberCount: 0, average: 0 };
    }
    const memberCount = current.teams.reduce((total, team) => total + team.members.length, 0);
    const average = Math.round(
      current.teams.reduce(
        (total, team) =>
          total + team.metrics.skillBalance + team.metrics.goalAlignment + team.metrics.energy,
        0
      ) /
        Math.max(1, current.teams.length * 3)
    );
    return { teamCount: current.teams.length, memberCount, average };
  }, [visibleResult]);

  function rematch() {
    setVisibleResult(runMatching());
  }

  async function share() {
    const text = `${settings.name} 팀 매칭 완료: ${summary.memberCount}명, ${summary.teamCount}팀, 평균 점수 ${summary.average}%`;
    await navigator.clipboard?.writeText(text);
    setShared(true);
    window.setTimeout(() => setShared(false), 1600);
  }

  if (!visibleResult) {
    return (
      <AppShell backHref="/admin">
        <div className="page-shell py-20 text-center">
          <p className="font-black text-slate-500">결과를 준비하는 중입니다.</p>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell backHref="/admin">
      <div className="page-shell">
        <section className="mb-10 text-center">
          <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-brand-red text-white shadow-redglow">
            <Sparkles size={42} />
          </div>
          <h1 className="font-display text-4xl font-black uppercase text-brand-navy sm:text-5xl">
            팀 매칭이 완료되었습니다!
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base font-semibold leading-7 text-slate-500">
            실력, 목표, 작업 스타일을 분석하여 최적의 스쿼드를 구성했습니다.
          </p>
          <div className="mx-auto mt-6 grid max-w-3xl gap-3 sm:grid-cols-3">
            <SummaryStat label="참가자" value={`${summary.memberCount}명`} />
            <SummaryStat label="생성 팀" value={`${summary.teamCount}팀`} />
            <SummaryStat label="평균 적합도" value={`${summary.average}%`} />
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visibleResult.teams.map((team, index) => (
            <TeamCard key={team.id} team={team} index={index} />
          ))}
        </section>

        <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <PrimaryButton onClick={share} className="bg-brand-red hover:bg-red-500">
            {shared ? <Check size={18} /> : <Share2 size={18} />}
            {shared ? "공유 문구 복사됨" : "결과 공유하기"}
          </PrimaryButton>
          <GhostButton onClick={rematch}>
            <RefreshCw size={18} />
            다시 매칭하기
          </GhostButton>
          <Link
            href="/admin"
            className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 py-3 font-bold text-brand-navy transition hover:bg-surface-low"
          >
            확인
          </Link>
        </div>
      </div>

      <GeneratedImages images={visibleResult.images} />
      <div className="h-20" />
    </AppShell>
  );
}

function SummaryStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-ambient">
      <p className="text-xs font-black uppercase text-slate-400">{label}</p>
      <p className="mt-1 font-display text-2xl font-black text-brand-navy">{value}</p>
    </div>
  );
}
