"use client";

import Link from "next/link";
import {
  Brain,
  Copy,
  Link2,
  Minus,
  Play,
  Plus,
  RefreshCw,
  Scale,
  Settings,
  Users
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { ParticipantRoster } from "@/components/ParticipantRoster";
import { GhostButton, Panel, TextInput } from "@/components/ui";
import { useHackathonState } from "@/lib/use-hackathon-state";

export default function AdminPage() {
  const {
    settings,
    participants,
    updateSettings,
    setCriteria,
    resetDemo,
    loaded
  } = useHackathonState();

  const progress = Math.min(100, Math.round((participants.length / settings.targetParticipants) * 100));

  return (
    <AppShell>
      <div className="page-shell">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 rounded-lg bg-brand-indigo/10 px-3 py-2 text-xs font-black uppercase text-brand-indigo">
              <Settings size={15} />
              Admin Setup
            </p>
            <h1 className="font-display text-4xl font-black text-brand-navy sm:text-5xl">관리자 설정</h1>
            <p className="mt-3 max-w-2xl text-base font-semibold leading-7 text-slate-500">
              다가오는 행사를 위한 환경을 설정하고, 참가자 현황과 매칭 준비 상태를 확인하세요.
            </p>
          </div>
          <GhostButton onClick={resetDemo} className="w-fit">
            <RefreshCw size={18} />
            데모 초기화
          </GhostButton>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-8">
            <Panel>
              <label className="mb-3 block text-xs font-black uppercase text-slate-500" htmlFor="hackathon-name">
                행사 이름
              </label>
              <TextInput
                id="hackathon-name"
                value={settings.name}
                onChange={(event) => updateSettings({ name: event.target.value })}
                placeholder="예: 2024 AI 아이디어톤"
              />
            </Panel>

            <Panel>
              <p className="mb-5 text-xs font-black uppercase text-slate-500">팀별 인원 설정</p>
              <div className="flex items-center gap-6">
                <div className="flex-1">
                  <h2 className="text-xl font-black text-brand-navy">팀당 목표 인원</h2>
                  <p className="mt-1 text-sm font-semibold text-slate-500">행사에 가장 적합한 팀원 수</p>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    className="focus-ring flex h-10 w-10 items-center justify-center rounded-full bg-surface-low text-brand-indigo transition hover:bg-surface-mid"
                    onClick={() => updateSettings({ teamSize: settings.teamSize - 1 })}
                    aria-label="팀원 수 줄이기"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="w-8 text-center font-display text-2xl font-black text-brand-navy">
                    {settings.teamSize}
                  </span>
                  <button
                    type="button"
                    className="focus-ring flex h-10 w-10 items-center justify-center rounded-full bg-surface-low text-brand-indigo transition hover:bg-surface-mid"
                    onClick={() => updateSettings({ teamSize: settings.teamSize + 1 })}
                    aria-label="팀원 수 늘리기"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>
            </Panel>

            <Panel>
              <p className="mb-5 text-xs font-black uppercase text-slate-500">매칭 기준</p>
              <div className="grid gap-3 md:grid-cols-2">
                <CriteriaOption
                  active={settings.criteria === "balanced"}
                  title="균형 잡힌 실력 기반"
                  description="프론트엔드, 백엔드, 디자인, 기획 역할 혼합"
                  icon={<Scale size={22} />}
                  onClick={() => setCriteria("balanced")}
                />
                <CriteriaOption
                  active={settings.criteria === "personality"}
                  title="비슷한 성향 기반"
                  description="작업 스타일과 목표가 비슷한 참가자 그룹화"
                  icon={<Brain size={22} />}
                  onClick={() => setCriteria("personality")}
                />
              </div>
            </Panel>
          </div>

          <aside className="flex flex-col gap-6 lg:col-span-4">
            <Panel className="relative overflow-hidden">
              <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-brand-blue/10 blur-2xl" />
              <p className="relative z-10 mb-2 text-xs font-black uppercase text-slate-500">참여 현황</p>
              <div className="relative z-10 mb-5 flex items-end gap-2">
                <span className="font-display text-6xl font-black text-brand-navy">{participants.length}</span>
                <span className="pb-3 text-sm font-bold text-slate-500">명 참여 중</span>
              </div>
              <div className="mb-2 h-2 overflow-hidden rounded-full bg-surface-mid">
                <div className="h-full rounded-full bg-brand-blue" style={{ width: `${progress}%` }} />
              </div>
              <p className="text-right text-sm font-bold text-slate-500">목표: {settings.targetParticipants}</p>
            </Panel>

            <div className="grid gap-3">
              <Link
                href="/invite"
                className="focus-ring inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-blue px-5 py-3 font-bold text-white shadow-ambient transition hover:bg-blue-500 active:scale-[0.98]"
              >
                <Link2 size={18} />
                초대 링크 생성
              </Link>
              <Link
                href="/matching"
                className="focus-ring inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-green px-5 py-3 font-black text-brand-navy shadow-ambient transition hover:brightness-95 active:scale-[0.98]"
              >
                <Play size={18} />
                팀 매칭 시작
              </Link>
              <button
                type="button"
                className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 py-3 font-bold text-brand-navy transition hover:bg-surface-low"
                onClick={() => navigator.clipboard?.writeText(`${window.location.origin}/join?code=${settings.inviteCode}`)}
              >
                <Copy size={18} />
                등록 링크 복사
              </button>
            </div>

            <Panel className="bg-brand-navy text-white">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                  <Users size={20} />
                </div>
                <div>
                  <p className="text-xs font-black uppercase text-white/50">Demo Readiness</p>
                  <h3 className="font-display text-xl font-black">심사용 흐름 준비됨</h3>
                </div>
              </div>
              <ul className="space-y-2 text-sm font-semibold leading-6 text-white/72">
                <li>참가자 등록과 목록 조회가 연결되어 있습니다.</li>
                <li>매칭 기준 변경 시 결과가 다시 계산됩니다.</li>
                <li>이미지 생성 모듈은 실패 시에도 SVG fallback을 표시합니다.</li>
              </ul>
            </Panel>
          </aside>
        </div>

        <div id="participants" className="mt-8">
          <ParticipantRoster participants={loaded ? participants : []} compact />
        </div>
      </div>
    </AppShell>
  );
}

function CriteriaOption({
  active,
  title,
  description,
  icon,
  onClick
}: {
  active: boolean;
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`focus-ring flex min-h-24 w-full items-center justify-between gap-4 rounded-xl border p-4 text-left shadow-sm transition ${
        active
          ? "border-brand-indigo bg-brand-indigo/10 text-brand-indigo"
          : "border-slate-200 bg-white text-slate-600 hover:bg-surface-low"
      }`}
    >
      <span className="flex min-w-0 items-center gap-3">
        <span className="shrink-0">{icon}</span>
        <span className="min-w-0">
          <span className="block font-black text-brand-navy">{title}</span>
          <span className="mt-1 block text-sm font-semibold leading-5 text-slate-500">{description}</span>
        </span>
      </span>
      <span
        className={`h-5 w-5 shrink-0 rounded-full border-2 ${
          active ? "border-brand-indigo bg-brand-indigo shadow-[inset_0_0_0_4px_white]" : "border-slate-300"
        }`}
      />
    </button>
  );
}
