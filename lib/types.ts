export type Role = "Developer" | "Designer" | "Planner" | "PM" | "Data";
export type Gender = "Male" | "Female";
export type Experience = "Student" | "1-2" | "3-5" | "Senior";
export type Goal = "Winner" | "Experience" | "Networking";
export type MatchingCriteria = "balanced" | "personality";

export interface Participant {
  id: string;
  name: string;
  gender: Gender;
  mbti: string;
  role: Role;
  experience: Experience;
  goal: Goal;
  skills: string[];
  joinedAt: string;
}

export interface HackathonSettings {
  name: string;
  targetParticipants: number;
  teamSize: number;
  criteria: MatchingCriteria;
  inviteCode: string;
}

export interface TeamMetrics {
  skillBalance: number;
  goalAlignment: number;
  energy: number;
}

export interface Team {
  id: string;
  name: string;
  color: "red" | "blue" | "yellow" | "green";
  icon: "rocket" | "analytics" | "brush" | "bolt";
  members: Participant[];
  comment: string;
  metrics: TeamMetrics;
}

export interface GeneratedImage {
  id: string;
  type: "poster" | "hero" | "logo";
  title: string;
  description: string;
  src: string;
}

export interface MatchingResult {
  id: string;
  generatedAt: string;
  settingsSnapshot: HackathonSettings;
  teams: Team[];
  images: GeneratedImage[];
}

export interface HackathonState {
  settings: HackathonSettings;
  participants: Participant[];
  result: MatchingResult | null;
  lastSubmittedId: string | null;
}
