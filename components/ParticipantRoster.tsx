import { Code2, Database, Palette, Presentation, UserCog } from "lucide-react";
import { experienceLabels, goalLabels, roleLabels } from "@/lib/demo-data";
import type { Participant, Role } from "@/lib/types";

const roleIcons = {
  Developer: Code2,
  Designer: Palette,
  Planner: Presentation,
  PM: UserCog,
  Data: Database
} satisfies Record<Role, typeof Code2>;

const roleColors = {
  Developer: "bg-brand-indigo/10 text-brand-indigo",
  Designer: "bg-brand-red/10 text-brand-red",
  Planner: "bg-brand-yellow/20 text-amber-700",
  PM: "bg-brand-blue/10 text-brand-blue",
  Data: "bg-brand-mint/10 text-brand-mint"
} satisfies Record<Role, string>;

function initials(name: string) {
  return [...name].slice(0, 1).join("");
}

export function ParticipantRoster({
  participants,
  compact = false
}: {
  participants: Participant[];
  compact?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-panel border border-slate-200 bg-white shadow-ambient">
      <div className="flex flex-col gap-2 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-black uppercase text-slate-500">Participant List</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-brand-navy">참가자 목록</h2>
        </div>
        <span className="rounded-lg bg-surface-low px-3 py-2 text-sm font-black text-brand-indigo">
          {participants.length}명 등록
        </span>
      </div>
      <div className={compact ? "max-h-[420px] overflow-auto" : ""}>
        {participants.map((participant) => {
          const Icon = roleIcons[participant.role];
          return (
            <div
              key={participant.id}
              className="grid gap-4 border-b border-slate-100 px-6 py-4 last:border-b-0 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] md:items-center"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg font-black ${roleColors[participant.role]}`}
                >
                  {initials(participant.name)}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-base font-black text-brand-navy">{participant.name}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-500">
                    {participant.mbti} · {experienceLabels[participant.experience]}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-black ${roleColors[participant.role]}`}
                >
                  <Icon size={16} />
                  {roleLabels[participant.role]}
                </span>
                <span className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-bold text-slate-600">
                  {goalLabels[participant.goal]}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 md:justify-end">
                {participant.skills.slice(0, 3).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-500"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
