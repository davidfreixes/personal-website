import type { NextApiRequest, NextApiResponse } from "next";

import { fetchContributionCalendar } from "@/lib/github/contributions";

const DAY_IN_MS = 24 * 60 * 60 * 1000;
const DEFAULT_RANGE_DAYS = 365;
const MAX_RANGE_DAYS = 365 * 2;

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const rawUsername = req.query.username;
  const rawDays = req.query.days;
  const rawFrom = req.query.from;
  const rawTo = req.query.to;

  const username =
    typeof rawUsername === "string" && rawUsername.length > 0
      ? rawUsername
      : undefined;

  const daysValue =
    typeof rawDays === "string" ? Number.parseInt(rawDays, 10) : undefined;

  if (daysValue !== undefined) {
    if (Number.isNaN(daysValue) || daysValue <= 0 || daysValue > MAX_RANGE_DAYS) {
      return res
        .status(400)
        .json({ error: `Invalid days parameter. Provide a value between 1 and ${MAX_RANGE_DAYS}.` });
    }
  }

  const toDate =
    typeof rawTo === "string" ? new Date(rawTo) : new Date(Date.now());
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

  try {
    const data = await fetchContributionCalendar({
      username,
      from: fromDate,
      to: toDate,
    });

    return res.status(200).json(data);
  } catch (error) {
    console.error("GitHub contributions API error:", error);
    const message =
      error instanceof Error ? error.message : "Unexpected server error.";

    const status = message.includes("Missing GitHub username") ? 500 : 500;

    return res.status(status).json({ error: message });
  }
}

