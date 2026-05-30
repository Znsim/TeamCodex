"use client";

import Image from "next/image";
import Link from "next/link";
import { BellRing, CheckCircle2, ListChecks, Users } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { experienceLabels, roleLabels } from "@/lib/demo-data";
import { useHackathonState } from "@/lib/use-hackathon-state";

export default function ConfirmationPage() {
  const { lastSubmitted, participants } = useHackathonState();

  const participant = lastSubmitted ?? participants[0];

  return (
    <AppShell showNav={false}>
      <div className="page-shell flex min-h-[calc(100vh-96px)] max-w-2xl flex-col items-center justify-center text-center">
        <div className="relative mb-8 h-64 w-64 overflow-hidden rounded-full bg-surface-high shadow-ambient">
          <Image
            src="/assets/concept-poster.png"
            alt="TeamMatching CLAW character"
            fill
            priority
            sizes="256px"
            className="object-cover object-[50%_32%]"
          />
        </div>

        <div className="mb-8">
          <h1 className="font-display text-4xl font-black text-brand-indigo sm:text-5xl">
            제출이 완료되었습니다!
          </h1>
          <p className="mt-3 text-lg font-semibold leading-8 text-slate-500">
            해커톤에서 활약할 당신을 기다리고 있어요.
          </p>
        </div>

        <section className="relative mb-6 w-full overflow-hidden rounded-panel border border-slate-200 bg-white p-6 shadow-ambient">
          <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-green/40 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-brand-indigo/20 blur-2xl" />
          <div className="relative z-10 grid gap-5 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
            <div>
              <p className="mb-2 text-xs font-black uppercase text-slate-400">Name</p>
              <p className="font-display text-2xl font-black text-brand-navy">{participant?.name ?? "홍길동"}</p>
            </div>
            <div className="hidden h-12 w-px bg-line sm:block" />
            <div>
              <p className="mb-2 text-xs font-black uppercase text-slate-400">Role</p>
              <span className="inline-flex items-center rounded-full bg-brand-indigo/10 px-4 py-2 text-sm font-black text-brand-indigo">
                {participant ? roleLabels[participant.role] : "개발자"}
              </span>
              <p className="mt-2 text-sm font-bold text-slate-500">
                {participant ? experienceLabels[participant.experience] : "경력 선택 완료"}
              </p>
            </div>
          </div>
        </section>

        <div className="mb-8 inline-flex items-center gap-3 rounded-full bg-surface-low px-5 py-3 text-sm font-bold text-slate-600">
          <BellRing size={18} className="text-brand-green" />
          팀 매칭이 시작되면 알림을 드릴게요.
        </div>

        <div className="grid w-full gap-3 sm:grid-cols-2">
          <Link
            href="/admin"
            className="focus-ring inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-indigo px-5 py-3 font-bold text-white shadow-ambient transition hover:bg-brand-indigo2 active:scale-[0.98]"
          >
            <CheckCircle2 size={18} />
            확인
          </Link>
          <Link
            href="/admin#participants"
            className="focus-ring inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 py-3 font-bold text-brand-navy transition hover:bg-surface-low active:scale-[0.98]"
          >
            <Users size={18} />
            다른 참가자 현황 보기
          </Link>
        </div>

        <Link
          href="/matching"
          className="focus-ring mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-green px-5 py-3 font-black text-brand-navy shadow-ambient transition hover:brightness-95 sm:w-auto"
        >
          <ListChecks size={18} />
          바로 매칭 시연
        </Link>
      </div>
    </AppShell>
  );
}
