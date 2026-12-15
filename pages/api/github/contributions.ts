import type { NextApiRequest, NextApiResponse } from "next";

import { fetchContributionCalendar } from "@/lib/github/contributions";

const DAY_IN_MS = 24 * 60 * 60 * 1000;
const DEFAULT_RANGE_DAYS = 365;
const MAX_RANGE_DAYS = 365 * 2;

// The site only ever shows the owner's activity. Never let a caller pick another
// account: the request runs with the site's GitHub token.
const GITHUB_USERNAME = process.env.GITHUB_USERNAME || "davidfreixes";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const rawDays = req.query.days;
  const rawFrom = req.query.from;
  const rawTo = req.query.to;

  const daysValue =
    typeof rawDays === "string" ? Number.parseInt(rawDays, 10) : undefined;

  if (daysValue !== undefined) {
    if (Number.isNaN(daysValue) || daysValue <= 0 || daysValue > MAX_RANGE_DAYS) {
      return res.status(400).json({
        error: `Invalid days parameter. Provide a value between 1 and ${MAX_RANGE_DAYS}.`,
      });
    }
  }

  const now = Date.now();
  const toDate = typeof rawTo === "string" ? new Date(rawTo) : new Date(now);
  if (Number.isNaN(toDate.getTime())) {
    return res.status(400).json({ error: "Invalid `to` date parameter." });
  }

  let fromDate: Date;
  if (typeof rawFrom === "string") {
    fromDate = new Date(rawFrom);
    if (Number.isNaN(fromDate.getTime())) {
      return res.status(400).json({ error: "Invalid `from` date parameter." });
    }
  } else {
    const days = daysValue ?? DEFAULT_RANGE_DAYS;
    fromDate = new Date(toDate.getTime() - (days - 1) * DAY_IN_MS);
  }

  if (fromDate > toDate) {
    return res
      .status(400)
      .json({ error: "`from` date must be before `to` date." });
  }

  if (toDate.getTime() - fromDate.getTime() > MAX_RANGE_DAYS * DAY_IN_MS) {
    return res
      .status(400)
      .json({ error: `Date range cannot exceed ${MAX_RANGE_DAYS} days.` });
  }

  try {
    const data = await fetchContributionCalendar({
      username: GITHUB_USERNAME,
      from: fromDate,
      to: toDate,
    });

    // Cache at the edge: contributions change slowly and every miss spends API quota.
    res.setHeader(
      "Cache-Control",
      "public, s-maxage=3600, stale-while-revalidate=86400"
    );
    return res.status(200).json(data);
  } catch (error) {
    // Log only status and message: the full axios error carries the request
    // headers, including the GitHub token.
    const status = (error as { response?: { status?: number } })?.response?.status;
    const message = error instanceof Error ? error.message : String(error);
    console.error(`GitHub contributions API error (${status ?? "no status"}): ${message}`);
    return res
      .status(502)
      .json({ error: "Could not load GitHub activity right now." });
  }
}
