import { githubGraphqlClient } from "./client";
import type {
  ContributionCalendar,
  ContributionDay,
  ContributionMonth,
  ContributionWeek,
} from "./types";

const GITHUB_USERNAME = process.env.GITHUB_USERNAME;

const CONTRIBUTIONS_QUERY = `
  query ($username: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $username) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          weeks {
            firstDay
            contributionDays {
              color
              contributionCount
              contributionLevel
              date
            }
          }
          colors
          months {
            firstDay
            name
            totalWeeks
          }
        }
      }
    }
  }
`;

type ContributionsQueryResponse = {
  data: {
    user: {
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number;
          weeks: ContributionWeek[];
          colors: string[];
          months: ContributionMonth[];
        };
      };
    } | null;
  };
  errors?: Array<{ message?: string }>;
};

interface FetchContributionCalendarOptions {
  username?: string;
  from: Date;
  to: Date;
}

const DAY_IN_MS = 24 * 60 * 60 * 1000;

function isConsecutiveDay(previous: Date, current: Date) {
  const diff = Math.round((current.getTime() - previous.getTime()) / DAY_IN_MS);
  return diff === 1;
}

function calculateStreaks(days: ContributionDay[]) {
  const sortedDays = [...days].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  let longestStreak = 0;
  let runningStreak = 0;
  let previousDate: Date | null = null;
  let previousCount = 0;

  for (const day of sortedDays) {
    const currentDate = new Date(day.date);
    if (
      day.contributionCount > 0 &&
      previousDate &&
      isConsecutiveDay(previousDate, currentDate) &&
      previousCount > 0
    ) {
      runningStreak += 1;
    } else if (day.contributionCount > 0) {
      runningStreak = 1;
    } else {
      runningStreak = 0;
    }

    if (day.contributionCount > 0) {
      longestStreak = Math.max(longestStreak, runningStreak);
    }

    previousDate = currentDate;
    previousCount = day.contributionCount;
  }

  let currentStreak = 0;
  let lastContributionDate: Date | null = null;

  for (let index = sortedDays.length - 1; index >= 0; index -= 1) {
    const day = sortedDays[index];
    const currentDate = new Date(day.date);

    if (day.contributionCount === 0) {
      if (currentStreak === 0) {
        continue;
      }
      break;
    }

    if (
      currentStreak > 0 &&
      lastContributionDate &&
      !isConsecutiveDay(currentDate, lastContributionDate)
    ) {
      break;
    }

    currentStreak += 1;
    lastContributionDate = currentDate;
  }

  return { currentStreak, longestStreak };
}

function flattenContributionDays(weeks: ContributionWeek[]) {
  return weeks.flatMap((week) => week.contributionDays);
}

export async function fetchContributionCalendar({
  username = GITHUB_USERNAME,
  from,
  to,
}: FetchContributionCalendarOptions): Promise<ContributionCalendar> {
  if (!username) {
    throw new Error(
      "Missing GitHub username. Provide it via options or set GITHUB_USERNAME env variable."
    );
  }

  if (from > to) {
    throw new Error("Invalid date range: `from` must be before `to`.");
  }

  const response = await githubGraphqlClient.post<ContributionsQueryResponse>(
    "",
    {
      query: CONTRIBUTIONS_QUERY,
      variables: {
        username,
        from: from.toISOString(),
        to: to.toISOString(),
      },
    }
  );
  console.log("response", response.data);

  const calendar =
    response.data.data.user?.contributionsCollection.contributionCalendar;

  if (!calendar) {
    const graphErrors = response.data.errors?.map((err) => err?.message).join(", ");
    if (graphErrors) {
      throw new Error(graphErrors);
    }
    throw new Error("Unable to retrieve GitHub contributions for the user.");
  }

  const allDays = flattenContributionDays(calendar.weeks);
  const streaks = calculateStreaks(allDays);

  return {
    totalContributions: calendar.totalContributions,
    weeks: calendar.weeks,
    colors: calendar.colors,
    months: calendar.months,
    currentStreak: streaks.currentStreak,
    longestStreak: streaks.longestStreak,
    from: from.toISOString(),
    to: to.toISOString(),
  };
}

