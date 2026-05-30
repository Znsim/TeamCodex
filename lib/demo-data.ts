import type { HackathonSettings, Participant } from "./types";

export const defaultSettings: HackathonSettings = {
  name: "2024 AI 아이디어톤",
  targetParticipants: 30,
  teamSize: 4,
  criteria: "balanced",
  inviteCode: "x7y9z"
};

export const roleLabels = {
  Developer: "개발자",
  Designer: "디자이너",
  Planner: "기획자",
  PM: "PM",
  Data: "데이터"
} as const;

export const experienceLabels = {
  Student: "학생 / 초보자",
  "1-2": "1-2년",
  "3-5": "3-5년",
  Senior: "시니어"
} as const;

export const goalLabels = {
  Winner: "수상 지향",
  Experience: "경험 지향",
  Networking: "네트워킹"
} as const;

export const goalDescriptions = {
  Winner: "심사 기준과 완성도를 최우선으로 움직이는 참가자입니다.",
  Experience: "새 기술과 협업 경험을 얻는 것을 중요하게 생각합니다.",
  Networking: "새로운 동료와의 관계 형성을 목표로 참여합니다."
} as const;

export const mbtiOptions = [
  "INTJ",
  "INTP",
  "ENTJ",
  "ENTP",
  "INFJ",
  "INFP",
  "ENFJ",
  "ENFP",
  "ISTJ",
  "ISFJ",
  "ESTJ",
  "ESFJ",
  "ISTP",
  "ISFP",
  "ESTP",
  "ESFP"
];

export const defaultParticipants: Participant[] = [
  {
    id: "p-001",
    name: "김철수",
    gender: "Male",
    mbti: "ENTJ",
    role: "Developer",
    experience: "Senior",
    goal: "Winner",
    skills: ["React", "Node.js", "AI API"],
    joinedAt: "2026-05-30T08:10:00.000Z"
  },
  {
    id: "p-002",
    name: "이영희",
    gender: "Female",
    mbti: "ENFP",
    role: "Designer",
    experience: "3-5",
    goal: "Experience",
    skills: ["UX", "Figma", "Branding"],
    joinedAt: "2026-05-30T08:13:00.000Z"
  },
  {
    id: "p-003",
    name: "박지민",
    gender: "Male",
    mbti: "INFJ",
    role: "Planner",
    experience: "Senior",
    goal: "Winner",
    skills: ["PRD", "Research", "Pitch"],
    joinedAt: "2026-05-30T08:18:00.000Z"
  },
  {
    id: "p-004",
    name: "최민호",
    gender: "Male",
    mbti: "INTP",
    role: "Data",
    experience: "3-5",
    goal: "Experience",
    skills: ["Python", "ML", "Analytics"],
    joinedAt: "2026-05-30T08:21:00.000Z"
  },
  {
    id: "p-005",
    name: "강은지",
    gender: "Female",
    mbti: "ISTJ",
    role: "Developer",
    experience: "Senior",
    goal: "Winner",
    skills: ["Backend", "DB", "Infra"],
    joinedAt: "2026-05-30T08:24:00.000Z"
  },
  {
    id: "p-006",
    name: "정수현",
    gender: "Female",
    mbti: "ISFP",
    role: "Developer",
    experience: "1-2",
    goal: "Experience",
    skills: ["Frontend", "CSS", "Motion"],
    joinedAt: "2026-05-30T08:28:00.000Z"
  },
  {
    id: "p-007",
    name: "윤서연",
    gender: "Female",
    mbti: "ESFJ",
    role: "Designer",
    experience: "3-5",
    goal: "Networking",
    skills: ["UI", "Design System", "Proto"],
    joinedAt: "2026-05-30T08:30:00.000Z"
  },
  {
    id: "p-008",
    name: "조현우",
    gender: "Male",
    mbti: "ENTP",
    role: "Designer",
    experience: "Senior",
    goal: "Winner",
    skills: ["3D", "Motion", "Visual"],
    joinedAt: "2026-05-30T08:35:00.000Z"
  },
  {
    id: "p-009",
    name: "오지훈",
    gender: "Male",
    mbti: "ESTP",
    role: "Developer",
    experience: "Student",
    goal: "Networking",
    skills: ["Next.js", "Prototype", "QA"],
    joinedAt: "2026-05-30T08:42:00.000Z"
  },
  {
    id: "p-010",
    name: "임유진",
    gender: "Female",
    mbti: "INFP",
    role: "Planner",
    experience: "3-5",
    goal: "Experience",
    skills: ["Story", "Market", "Pitch"],
    joinedAt: "2026-05-30T08:45:00.000Z"
  },
  {
    id: "p-011",
    name: "한도윤",
    gender: "Male",
    mbti: "ENFJ",
    role: "PM",
    experience: "3-5",
    goal: "Winner",
    skills: ["Sprint", "Ops", "Demo"],
    joinedAt: "2026-05-30T08:49:00.000Z"
  },
  {
    id: "p-012",
    name: "서민재",
    gender: "Male",
    mbti: "ISTP",
    role: "Developer",
    experience: "1-2",
    goal: "Experience",
    skills: ["Mobile", "API", "Testing"],
    joinedAt: "2026-05-30T08:53:00.000Z"
  }
];
