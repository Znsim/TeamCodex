import { defaultSettings } from "./demo-data";
import { generateImageSet } from "./image-generation";
import type {
  Experience,
  HackathonSettings,
  MatchingResult,
  Participant,
  Role,
  Team
} from "./types";

const experienceScore: Record<Experience, number> = {
  Student: 1,
  "1-2": 2,
  "3-5": 3,
  Senior: 4
};

const roleWeight: Record<Role, number> = {
  Developer: 5,
  Designer: 4,
  Planner: 3,
  PM: 4,
  Data: 4
};

const names = ["혁신가들", "데이터 분석가들", "창의적 혼돈", "네온 빌더스", "프로토 헌터스"];
const colors: Team["color"][] = ["red", "blue", "yellow", "green"];
const icons: Team["icon"][] = ["rocket", "analytics", "brush", "bolt"];

function seededSortValue(participant: Participant, criteria: HackathonSettings["criteria"]) {
  const nameSeed = [...participant.name].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const goalSeed = criteria === "personality" ? participant.goal.charCodeAt(0) * 7 : roleWeight[participant.role] * 13;
  return experienceScore[participant.experience] * 1000 + roleWeight[participant.role] * 100 + goalSeed + nameSeed;
}

function roleDiversityScore(members: Participant[]) {
  const roleCount = new Set(members.map((member) => member.role)).size;
  return Math.min(100, Math.round((roleCount / Math.max(1, members.length)) * 100 + 16));
}

function goalAlignmentScore(members: Participant[]) {
  const counts = members.reduce<Record<string, number>>((acc, member) => {
    acc[member.goal] = (acc[member.goal] ?? 0) + 1;
    return acc;
  }, {});
  const largestGroup = Math.max(...Object.values(counts));
  return Math.min(98, Math.round((largestGroup / Math.max(1, members.length)) * 55 + 42));
}

function energyScore(members: Participant[]) {
  const score = members.reduce((total, member) => {
    const extrovert = member.mbti.startsWith("E") ? 9 : 4;
    const seniority = experienceScore[member.experience] * 7;
    const goalBoost = member.goal === "Winner" ? 14 : member.goal === "Networking" ? 10 : 8;
    return total + extrovert + seniority + goalBoost;
  }, 0);

  return Math.min(99, Math.max(68, Math.round(score / Math.max(1, members.length) + 45)));
}

function teamComment(team: Team, criteria: HackathonSettings["criteria"]) {
  const hasSenior = team.members.some((member) => member.experience === "Senior");
  const hasDesigner = team.members.some((member) => member.role === "Designer");
  const hasDeveloper = team.members.some((member) => member.role === "Developer");
  const topGoal = team.members[0]?.goal;

  if (criteria === "personality") {
    return `"${topGoal === "Winner" ? "승부욕" : topGoal === "Networking" ? "관계 중심 에너지" : "학습 동기"}가 잘 맞는 팀입니다. 빠른 합의와 안정적인 협업 흐름이 기대됩니다."`;
  }

  if (hasSenior && hasDeveloper && hasDesigner) {
    return "\"높은 구현력과 시각적 완성도를 동시에 갖춘 강력한 팀입니다. 빠른 프로토타이핑이 기대됩니다.\"";
  }

  if (hasDeveloper) {
    return "\"기술 실행력이 탄탄한 그룹입니다. 명확한 문제 정의가 붙으면 빠르게 MVP를 만들 수 있습니다.\"";
  }

  return "\"창의적 에너지가 넘칩니다. 아이디어를 탄탄한 MVP로 발전시키기 위해 역할 조율이 중요합니다.\"";
}

export function createMatchingResult(
  participants: Participant[],
  settings: HackathonSettings = defaultSettings
): MatchingResult {
  const teamSize = Math.max(2, settings.teamSize);
  const teamCount = Math.max(1, Math.ceil(participants.length / teamSize));
  const sorted = [...participants].sort(
    (a, b) => seededSortValue(b, settings.criteria) - seededSortValue(a, settings.criteria)
  );

  const buckets = Array.from({ length: teamCount }, (_, index) => ({
    id: `team-${index + 1}`,
    name: names[index % names.length],
    color: colors[index % colors.length],
    icon: icons[index % icons.length],
    members: [] as Participant[],
    comment: "",
    metrics: {
      skillBalance: 0,
      goalAlignment: 0,
      energy: 0
    }
  }));

  sorted.forEach((participant, index) => {
    const cycle = Math.floor(index / teamCount);
    const rawIndex = index % teamCount;
    const bucketIndex = cycle % 2 === 0 ? rawIndex : teamCount - 1 - rawIndex;
    buckets[bucketIndex].members.push(participant);
  });

  const teams = buckets.map((team) => {
    const completed: Team = {
      ...team,
      metrics: {
        skillBalance: roleDiversityScore(team.members),
        goalAlignment: goalAlignmentScore(team.members),
        energy: energyScore(team.members)
      }
    };

    return {
      ...completed,
      comment: teamComment(completed, settings.criteria)
    };
  });

  return {
    id: `match-${Date.now()}`,
    generatedAt: new Date().toISOString(),
    settingsSnapshot: settings,
    teams,
    images: generateImageSet(settings, teams)
  };
}
