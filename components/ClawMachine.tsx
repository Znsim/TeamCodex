import { BarChart3, Brush, Check, Code2, Hourglass, RefreshCw } from "lucide-react";

export function ClawMachine({ progress = 66 }: { progress?: number }) {
  return (
    <div className="flex w-full max-w-lg flex-col items-center px-6 text-center">
      <div className="claw-glass animate-float relative mb-10 h-96 w-80 overflow-hidden rounded-2xl border-b-8 border-t-8 border-b-white/20 border-t-brand-red">
        <div className="absolute left-0 top-0 h-2 w-full bg-white/20" />
        <div className="animate-sway absolute left-1/2 top-0 z-20 -translate-x-1/2">
          <div className="animate-claw-drop flex flex-col items-center">
            <div className="h-4 w-12 rounded-b-md bg-brand-blue shadow-lg" />
            <div className="h-20 w-1 bg-slate-300" />
            <div className="flex h-4 w-14 justify-center rounded-sm bg-slate-200 shadow-lg">
              <div className="mt-1 h-2 w-2 rounded-full bg-brand-red" />
            </div>
            <div className="relative -mt-1 flex w-24 justify-between">
              <div className="animate-prong-left absolute right-1/2 mr-3 h-11 w-3 rounded-full bg-brand-red" />
              <div className="animate-prong-right absolute left-1/2 ml-3 h-11 w-3 rounded-full bg-brand-red" />
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-0 z-10 flex w-full items-end justify-around px-8">
          <div className="relative flex h-14 w-14 justify-center">
            <div className="animate-prize-lift absolute bottom-0 flex h-14 w-14 items-center justify-center rounded-xl border border-slate-200 bg-white text-brand-indigo shadow-xl">
              <Code2 size={24} />
            </div>
          </div>
          <div className="relative top-2 flex h-14 w-14 rotate-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-brand-red shadow-lg">
            <Brush size={24} />
          </div>
          <div className="relative top-1 flex h-14 w-14 -rotate-6 items-center justify-center rounded-xl border border-slate-200 bg-white text-brand-green shadow-lg">
            <BarChart3 size={24} />
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent" />
      </div>

      <h1 className="mb-3 font-display text-3xl font-black text-white sm:text-4xl">
        팀매칭 클로가 최적의 팀원을 집어 올리는 중...
      </h1>
      <p className="mb-10 max-w-md text-base font-semibold leading-7 text-slate-300">
        역할, 숙련도, 목표 성향을 분석해서 발표 가능한 팀 구성을 만드는 중입니다.
      </p>

      <div className="w-full max-w-sm space-y-4 text-left">
        <StatusRow done label="기술 스택 균형 맞추는 중..." />
        <StatusRow active label="목표 일치 확인 중..." />
        <StatusRow label="팀 배정 마무리 중..." />
      </div>
      <div className="mt-8 w-full max-w-sm">
        <div className="h-2 overflow-hidden rounded-full bg-white/15">
          <div
            className="animate-pulse-glow h-full rounded-full bg-brand-green"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-2 flex justify-between px-1 text-[10px] font-black uppercase text-slate-400">
          <span>진행률</span>
          <span className="text-brand-green">{progress}%</span>
        </div>
      </div>
    </div>
  );
}

function StatusRow({
  label,
  done = false,
  active = false
}: {
  label: string;
  done?: boolean;
  active?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 rounded-xl border p-3 backdrop-blur-sm ${
        active
          ? "border-brand-indigo/60 bg-brand-indigo/20 shadow-[0_0_18px_rgba(79,70,229,0.2)]"
          : done
            ? "border-white/15 bg-white/10"
            : "border-white/10 bg-transparent opacity-55"
      }`}
    >
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
          done ? "bg-brand-green text-brand-navy" : active ? "bg-brand-indigo text-white" : "border border-white/30 text-white"
        }`}
      >
        {done ? <Check size={16} /> : active ? <RefreshCw size={16} /> : <Hourglass size={16} />}
      </div>
      <span className="text-sm font-bold text-white">{label}</span>
    </div>
  );
}
