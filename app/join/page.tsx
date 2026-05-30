"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BadgeCheck,
  Brain,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Network,
  Palette,
  Rocket,
  School,
  Trophy,
  User,
  UserCog
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { ActionButton, FieldLabel, Panel, SelectInput, TextInput } from "@/components/ui";
import {
  experienceLabels,
  goalDescriptions,
  goalLabels,
  mbtiOptions,
  roleLabels
} from "@/lib/demo-data";
import { useHackathonState } from "@/lib/use-hackathon-state";
import type { Experience, Gender, Goal, Role } from "@/lib/types";

const roleIcons = {
  Developer: Code2,
  Designer: Palette,
  Planner: BriefcaseBusiness,
  PM: UserCog,
  Data: Brain
} as const;

const goalIcons = {
  Winner: Trophy,
  Experience: School,
  Networking: Network
} as const;

export default function JoinPage() {
  const router = useRouter();
  const { settings, addParticipant } = useHackathonState();
  const [name, setName] = useState("");
  const [gender, setGender] = useState<Gender>("Male");
  const [mbti, setMbti] = useState("");
  const [role, setRole] = useState<Role>("Developer");
  const [experience, setExperience] = useState<Experience | "">("");
  const [goal, setGoal] = useState<Goal>("Experience");
  const [skillInput, setSkillInput] = useState("React, Figma, Pitch");
  const [error, setError] = useState("");

  const inviteCode = settings.inviteCode;
  const selectedGoalDescription = goalDescriptions[goal];
  const skills = useMemo(
    () =>
      skillInput
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean)
        .slice(0, 5),
    [skillInput]
  );

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !mbti || !experience) {
      setError("성함, MBTI, 경력 수준을 모두 입력해주세요.");
      return;
    }

    addParticipant({
      name: name.trim(),
      gender,
      mbti,
      role,
      experience,
      goal,
      skills: skills.length > 0 ? skills : [roleLabels[role]]
    });
    router.push("/confirmation");
  }

  return (
    <AppShell backHref="/invite" showNav={false}>
      <div className="page-shell max-w-3xl">
        <div className="mb-10">
          <p className="mb-3 inline-flex items-center gap-2 rounded-lg bg-brand-indigo/10 px-3 py-2 text-xs font-black uppercase text-brand-indigo">
            <User size={15} />
            Invite {inviteCode}
          </p>
          <h1 className="font-display text-4xl font-black text-brand-navy sm:text-5xl">
            해커톤에 참여하세요!
          </h1>
          <p className="mt-3 text-base font-semibold leading-7 text-slate-500">
            최적의 팀을 찾기 위해 프로필을 설정해주세요.
          </p>
        </div>

        <form onSubmit={submit}>
          <Panel className="relative overflow-hidden">
            <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 rounded-bl-full bg-brand-green/20" />
            <div className="relative z-10 space-y-8">
              <div>
                <FieldLabel>성함</FieldLabel>
                <TextInput
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="예: 홍길동"
                  autoComplete="name"
                />
              </div>

              <div>
                <FieldLabel>성별</FieldLabel>
                <div className="grid rounded-xl bg-surface-low p-1 sm:grid-cols-2">
                  <Segment active={gender === "Male"} onClick={() => setGender("Male")} label="남성" />
                  <Segment active={gender === "Female"} onClick={() => setGender("Female")} label="여성" />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <FieldLabel>MBTI 유형</FieldLabel>
                  <SelectInput value={mbti} onChange={(event) => setMbti(event.target.value)}>
                    <option value="">MBTI 선택</option>
                    {mbtiOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </SelectInput>
                </div>
                <div>
                  <FieldLabel>경력 수준</FieldLabel>
                  <SelectInput
                    value={experience}
                    onChange={(event) => setExperience(event.target.value as Experience)}
                  >
                    <option value="">경력 선택</option>
                    {Object.entries(experienceLabels).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </SelectInput>
                </div>
              </div>

              <div>
                <FieldLabel>주요 역할</FieldLabel>
                <div className="flex flex-wrap gap-3">
                  {(Object.keys(roleLabels) as Role[]).map((option) => {
                    const Icon = roleIcons[option];
                    return (
                      <Chip
                        key={option}
                        active={role === option}
                        onClick={() => setRole(option)}
                        icon={<Icon size={18} />}
                        label={roleLabels[option]}
                        tone="primary"
                      />
                    );
                  })}
                </div>
              </div>

              <div>
                <FieldLabel>해커톤 목표</FieldLabel>
                <div className="flex flex-wrap gap-3">
                  {(Object.keys(goalLabels) as Goal[]).map((option) => {
                    const Icon = goalIcons[option];
                    return (
                      <Chip
                        key={option}
                        active={goal === option}
                        onClick={() => setGoal(option)}
                        icon={<Icon size={18} />}
                        label={goalLabels[option]}
                        tone={option === "Winner" ? "danger" : option === "Networking" ? "blue" : "success"}
                      />
                    );
                  })}
                </div>
                <div className="mt-4 rounded-xl border border-line bg-surface-low p-4 text-sm font-semibold leading-6 text-slate-600">
                  {selectedGoalDescription}
                </div>
              </div>

              <div>
                <FieldLabel>보유 스킬</FieldLabel>
                <TextInput
                  value={skillInput}
                  onChange={(event) => setSkillInput(event.target.value)}
                  placeholder="React, Figma, Pitch처럼 쉼표로 입력"
                />
                <div className="mt-3 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-brand-indigo/10 px-3 py-1.5 text-xs font-black text-brand-indigo"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {error ? (
                <div className="rounded-xl border border-brand-red/30 bg-brand-red/10 px-4 py-3 text-sm font-bold text-brand-red">
                  {error}
                </div>
              ) : null}

              <div className="border-t border-line pt-6">
                <ActionButton type="submit" className="w-full">
                  제출하고 준비하기!
                  <Rocket size={18} />
                </ActionButton>
                <p className="mt-3 text-center text-sm font-semibold text-slate-500">
                  제출 시 해커톤 행동 강령에 동의하는 것으로 간주됩니다.
                </p>
              </div>
            </div>
          </Panel>
        </form>
      </div>
    </AppShell>
  );
}

function Segment({
  active,
  label,
  onClick
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`focus-ring min-h-12 rounded-lg px-4 font-black transition ${
        active ? "bg-white text-brand-indigo shadow-sm" : "text-slate-500 hover:bg-white/60"
      }`}
    >
      {label}
    </button>
  );
}

function Chip({
  active,
  label,
  icon,
  tone,
  onClick
}: {
  active: boolean;
  label: string;
  icon: React.ReactNode;
  tone: "primary" | "danger" | "success" | "blue";
  onClick: () => void;
}) {
  const activeTone = {
    primary: "border-brand-indigo bg-brand-indigo text-white",
    danger: "border-brand-red bg-brand-red text-white",
    success: "border-brand-green bg-brand-green text-brand-navy",
    blue: "border-brand-blue bg-brand-blue text-white"
  }[tone];

  return (
    <button
      type="button"
      onClick={onClick}
      className={`focus-ring inline-flex min-h-11 items-center gap-2 rounded-full border px-5 py-2.5 font-black transition ${
        active ? activeTone : "border-line bg-white text-slate-600 hover:bg-surface-low"
      }`}
    >
      {active ? <BadgeCheck size={18} /> : icon}
      {label}
    </button>
  );
}
