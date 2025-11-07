export type ContributionLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

export interface ContributionDay {
  color: string;
  contributionCount: number;
  contributionLevel: ContributionLevel;
  date: string;
}

export interface ContributionWeek {
  firstDay: string;
  contributionDays: ContributionDay[];
}

export interface ContributionMonth {
  firstDay: string;
  name: string;
  totalWeeks: number;
}

export interface ContributionCalendar {
  totalContributions: number;
  weeks: ContributionWeek[];
  colors: string[];
  months: ContributionMonth[];
  currentStreak: number;
  longestStreak: number;
  from: string;
  to: string;
}

