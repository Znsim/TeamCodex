import { BarChart3, Brush, Rocket, Zap } from "lucide-react";
import { experienceLabels, roleLabels } from "@/lib/demo-data";
import type { Team } from "@/lib/types";

const colorStyles = {
  red: {
    accent: "bg-brand-red",
    text: "text-brand-red",
    soft: "bg-brand-red/10",
    hover: "hover:border-brand-red/30 hover:shadow-redglow"
  },
  blue: {
    accent: "bg-brand-blue",
    text: "text-brand-blue",
    soft: "bg-brand-blue/10",
    hover: "hover:border-brand-blue/30 hover:shadow-lift"
  },
  yellow: {
    accent: "bg-brand-yellow",
    text: "text-amber-600",
    soft: "bg-brand-yellow/20",
    hover: "hover:border-brand-yellow/40 hover:shadow-lift"
  },
  green: {
    accent: "bg-brand-mint",
    text: "text-brand-mint",
    soft: "bg-brand-mint/10",
    hover: "hover:border-brand-mint/30 hover:shadow-lift"
  }
};

const icons = {
  rocket: Rocket,
  analytics: BarChart3,
  brush: Brush,
  bolt: Zap
};

function gradeLabel(score: number) {
  if (score >= 90) return "A+";
  if (score >= 82) return "A";
  if (score >= 74) return "B+";
  return "B";
}

function initial(name: string) {
  return [...name][0] ?? "?";
}

export function TeamCard({ team, index }: { team: Team; index: number }) {
  const style = colorStyles[team.color];
  const Icon = icons[team.icon];

  return (
    <article
      className={`relative flex min-h-full flex-col overflow-hidden rounded-2xl border-2 border-slate-100 bg-white p-6 shadow-ambient transition duration-300 ${style.hover}`}
    >
      <div className={`absolute left-0 top-0 h-2 w-full ${style.accent}`} />
      <div className="mb-6 mt-2 flex items-start justify-between gap-4">
        <div>
          <span className={`mb-1 block text-xs font-black uppercase ${style.text}`}>{index + 1}팀</span>
          <h2 className="font-display text-2xl font-black text-brand-navy">{team.name}</h2>
        </div>
        <div className={`rounded-xl p-3 ${style.soft} ${style.text}`}>
          <Icon size={24} />
        </div>
      </div>

      <div className="mb-6 flex gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
        <span className={`mt-0.5 text-lg ${style.text}`}>✦</span>
        <p className="text-sm font-semibold leading-6 text-slate-600">{team.comment}</p>
      </div>

      <div className="mb-7">
        <h3 className="mb-4 text-xs font-black uppercase text-slate-400">
          멤버 구성 ({team.members.length})
        </h3>
        <div className="flex flex-col gap-3">
          {team.members.map((member) => (
            <div
              key={member.id}
              className="flex items-center gap-3 rounded-xl border border-transparent p-3 transition hover:border-slate-100 hover:bg-slate-50"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${style.soft} ${style.text} text-lg font-black`}>
                {initial(member.name)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-base font-black text-brand-navy">{member.name}</p>
                <p className="mt-1 text-xs font-bold text-slate-500">
                  {roleLabels[member.role]} · {member.mbti}
                </p>
              </div>
              <div className={`rounded-md px-2.5 py-1 text-[11px] font-black uppercase ${style.soft} ${style.text}`}>
                {experienceLabels[member.experience] === "학생 / 초보자"
                  ? "주니어"
                  : experienceLabels[member.experience]}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto rounded-xl border border-slate-100 bg-slate-50 p-4">
        <h3 className="mb-4 text-center text-xs font-black uppercase text-slate-500">팀 분석</h3>
        <Metric label="기술 균형" value={team.metrics.skillBalance} colorClass={style.accent} />
        <Metric label="목표 일치도" value={team.metrics.goalAlignment} colorClass="bg-brand-blue" />
        <Metric label="에너지 레벨" value={team.metrics.energy} colorClass="bg-brand-green" />
        <div className="mt-4 rounded-lg bg-white px-3 py-2 text-center text-sm font-black text-brand-navy">
          종합 등급 {gradeLabel(Math.round((team.metrics.skillBalance + team.metrics.goalAlignment + team.metrics.energy) / 3))}
        </div>
      </div>
    </article>
  );
}

function Metric({
  label,
  value,
  colorClass
}: {
  label: string;
  value: number;
  colorClass: string;
}) {
  return (
    <div className="mb-4 last:mb-0">
      <div className="mb-2 flex justify-between text-xs font-black uppercase text-brand-navy">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-200">
        <div className={`h-full rounded-full ${colorClass}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
