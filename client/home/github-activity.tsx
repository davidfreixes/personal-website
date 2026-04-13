import axios from "axios";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ChangeEvent, MouseEvent as ReactMouseEvent } from "react";
import { motion } from "framer-motion";
import { Chart } from "react-google-charts";
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  CalendarRange,
  ChevronDown,
  Flame,
  LoaderCircle,
  Minus,
  RefreshCw,
  TrendingDown,
  TrendingUp,
  Trophy,
  Zap,
} from "lucide-react";
import { useTranslations, useLocale } from "next-intl";

import type { ContributionCalendar, ContributionDay } from "@/lib/github/types";

type FetchState = "loading" | "success" | "error";

interface TooltipState {
  visible: boolean;
  x: number;
  y: number;
  content: string;
}

interface ContributionInsights {
  topDays: Array<{
    date: string;
    contributionCount: number;
    color: string;
  }>;
  topWeeks: Array<{
    firstDay: string;
    total: number;
  }>;
  topMonths: Array<{
    key: string;
    label: string;
    total: number;
  }>;
  weekdayAverages: Array<{
    key: number;
    label: string;
    average: number;
  }>;
  longestBreak: {
    length: number;
    startDate?: string;
    endDate?: string;
  } | null;
  recentActivity: {
    currentTotal: number;
    previousTotal: number;
    difference: number;
    trend: "up" | "down" | "flat";
    changePercentage: number | null;
  };
}

// Date formatters will be created dynamically based on locale

const DAY_IN_MS = 24 * 60 * 60 * 1000;

function getTooltip(day: ContributionDay, locale: string, t: any) {
  const dateFormatter = new Intl.DateTimeFormat(locale === "es" ? "es-ES" : locale === "fr" ? "fr-FR" : locale === "de" ? "de-DE" : "en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const formattedDate = dateFormatter.format(new Date(day.date));
  const contributions =
    day.contributionCount === 1
      ? t("contribution1")
      : `${day.contributionCount} ${t("contributions")}`;

  return `${contributions} • ${formattedDate}`;
}

function getDateRangeForYear(year: number) {
  const from = new Date(Date.UTC(year, 0, 1));
  const to = new Date(Date.UTC(year + 1, 0, 1));
  return { from, to };
}

export default function GithubActivity() {
  const t = useTranslations("github");
  const locale = useLocale();
  const [state, setState] = useState<FetchState>("loading");
  const [data, setData] = useState<ContributionCalendar | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState(() =>
    new Date().getUTCFullYear()
  );
  const [showDetails, setShowDetails] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const controllerRef = useRef<AbortController | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false,
    x: 0,
    y: 0,
    content: "",
  });

  // Create formatters based on locale
  const localeCode = locale === "es" ? "es-ES" : locale === "fr" ? "fr-FR" : locale === "de" ? "de-DE" : "en-US";
  const dateFormatter = useMemo(() => new Intl.DateTimeFormat(localeCode, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }), [localeCode]);
  const shortDateFormatter = useMemo(() => new Intl.DateTimeFormat(localeCode, {
    month: "short",
    day: "numeric",
  }), [localeCode]);
  const monthFormatter = useMemo(() => new Intl.DateTimeFormat(localeCode, {
    month: "long",
    year: "numeric",
  }), [localeCode]);
  const numberFormatter = useMemo(() => new Intl.NumberFormat(localeCode), [localeCode]);
  const numericDateFormatter = useMemo(() => new Intl.DateTimeFormat(localeCode, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }), [localeCode]);
  const weekdayLabelFormatter = useMemo(() => new Intl.DateTimeFormat(localeCode, {
    weekday: "long",
  }), [localeCode]);

  const fetchContributions = useCallback(async (year: number) => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setState("loading");
    setError(null);

    try {
      const { from, to } = getDateRangeForYear(year);
      const response = await axios.get<ContributionCalendar>(
        "/api/github/contributions",
        {
          signal: controller.signal,
          params: {
            from: from.toISOString(),
            to: to.toISOString(),
          },
        }
      );
      setData(response.data);
      setState("success");
    } catch (err) {
      if (axios.isCancel(err)) {
        return;
      }
      const message =
        err instanceof Error ? err.message : t("errorTitle");
      setError(message);
      setState("error");
    }
  }, []);

  useEffect(() => {
    fetchContributions(selectedYear);

    return () => {
      controllerRef.current?.abort();
    };
  }, [fetchContributions, selectedYear]);

  useEffect(() => {
    const hasWindow = typeof window !== "undefined";
    setIsClient(hasWindow);
    if (!hasWindow) {
      return;
    }

    const mediaQuery = window.matchMedia("(max-width: 640px)");
    const handleMediaChange = (event: MediaQueryListEvent) => {
      setIsSmallScreen(event.matches);
    };

    setIsSmallScreen(mediaQuery.matches);

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleMediaChange);
    } else if (typeof mediaQuery.addListener === "function") {
      mediaQuery.addListener(handleMediaChange);
    }
    return () => {
      if (typeof mediaQuery.removeEventListener === "function") {
        mediaQuery.removeEventListener("change", handleMediaChange);
      } else if (typeof mediaQuery.removeListener === "function") {
        mediaQuery.removeListener(handleMediaChange);
      }
    };
  }, []);

  const monthSpans = useMemo(() => {
    if (!data) return [];
    return data.months
      .filter((month) => month.totalWeeks > 0)
      .map((month) => ({
        label: month.name,
        weeks: month.totalWeeks,
      }));
  }, [data]);

  const flattenedDays = useMemo(() => {
    if (!data) return [];
    return data.weeks.flatMap((week) => week.contributionDays);
  }, [data]);

  const insights = useMemo<ContributionInsights | null>(() => {
    if (!data) return null;

    const days = [...flattenedDays].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    if (days.length === 0) {
      return {
        topDays: [],
        topWeeks: [],
        topMonths: [],
        weekdayAverages: [],
        longestBreak: null,
        recentActivity: {
          currentTotal: 0,
          previousTotal: 0,
          difference: 0,
          trend: "flat",
          changePercentage: null,
        },
      };
    }

    const topDays = days
      .filter((day) => day.contributionCount > 0)
      .sort((a, b) => {
        if (b.contributionCount !== a.contributionCount) {
          return b.contributionCount - a.contributionCount;
        }
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      })
      .slice(0, 5);

    const topWeeks = data.weeks
      .map((week) => ({
        firstDay: week.firstDay,
        total: week.contributionDays.reduce(
          (sum, day) => sum + day.contributionCount,
          0
        ),
      }))
      .filter((week) => week.total > 0)
      .sort((a, b) => b.total - a.total)
      .slice(0, 3);

    const monthTotals = new Map<
      string,
      { label: string; total: number; sortKey: number }
    >();
    days.forEach((day) => {
      const date = new Date(day.date);
      const key = `${date.getUTCFullYear()}-${date.getUTCMonth()}`;
      const label = monthFormatter.format(date);
      const sortKey = date.getUTCFullYear() * 12 + date.getUTCMonth();
      const current = monthTotals.get(key);
      if (!current) {
        monthTotals.set(key, {
          label,
          total: day.contributionCount,
          sortKey,
        });
      } else {
        current.total += day.contributionCount;
      }
    });

    const topMonths = Array.from(monthTotals, ([key, value]) => ({
      key,
      label: value.label,
      total: value.total,
      sortKey: value.sortKey,
    }))
      .filter((month) => month.total > 0)
      .sort((a, b) => b.total - a.total || b.sortKey - a.sortKey)
      .slice(0, 3)
      .map(({ sortKey, ...rest }) => rest);

    const weekdayTotals = Array.from({ length: 7 }, () => ({
      total: 0,
      count: 0,
    }));

    days.forEach((day) => {
      const date = new Date(day.date);
      const weekday = date.getUTCDay();
      weekdayTotals[weekday].total += day.contributionCount;
      weekdayTotals[weekday].count += 1;
    });

    const weekdayAverages = weekdayTotals
      .map((value, index) => ({
        key: index,
        label: weekdayLabelFormatter
          .format(new Date(Date.UTC(2023, 0, 1 + index)))
          .replace(/^\w/, (c) => c.toUpperCase()),
        average:
          value.count === 0
            ? 0
            : Math.round((value.total / value.count) * 10) / 10,
      }))
      .sort((a, b) => b.average - a.average);

    let longestBreak: ContributionInsights["longestBreak"] = null;
    let currentBreakLength = 0;
    let currentBreakStart: string | undefined;

    days.forEach((day, index) => {
      if (day.contributionCount === 0) {
        currentBreakLength += 1;
        if (!currentBreakStart) {
          currentBreakStart = day.date;
        }
        const isLastDay = index === days.length - 1;
        if (isLastDay && currentBreakLength > 0) {
          longestBreak = {
            length: currentBreakLength,
            startDate: currentBreakStart,
            endDate: day.date,
          };
        }
      } else if (currentBreakLength > 0) {
        if (!longestBreak || currentBreakLength > longestBreak.length) {
          longestBreak = {
            length: currentBreakLength,
            startDate: currentBreakStart,
            endDate: days[index - 1]?.date,
          };
        }
        currentBreakLength = 0;
        currentBreakStart = undefined;
      }
    });

    const toDate = new Date(data.to);
    const last30Start = new Date(toDate.getTime() - 29 * DAY_IN_MS);
    const previous30Start = new Date(last30Start.getTime() - 30 * DAY_IN_MS);
    const previous30End = new Date(last30Start.getTime() - DAY_IN_MS);

    let currentTotal = 0;
    let previousTotal = 0;

    days.forEach((day) => {
      const date = new Date(day.date);
      const time = date.getTime();
      if (time >= last30Start.getTime() && time <= toDate.getTime()) {
        currentTotal += day.contributionCount;
      } else if (
        time >= previous30Start.getTime() &&
        time <= previous30End.getTime()
      ) {
        previousTotal += day.contributionCount;
      }
    });

    let trend: "up" | "down" | "flat" = "flat";
    if (currentTotal > previousTotal) {
      trend = "up";
    } else if (currentTotal < previousTotal) {
      trend = "down";
    }

    const difference = currentTotal - previousTotal;
    const changePercentage =
      previousTotal === 0
        ? null
        : Math.round((difference / previousTotal) * 1000) / 10;

    return {
      topDays,
      topWeeks,
      topMonths,
      weekdayAverages,
      longestBreak,
      recentActivity: {
        currentTotal,
        previousTotal,
        difference,
        trend,
        changePercentage,
      },
    };
  }, [data, flattenedDays, monthFormatter, weekdayLabelFormatter]);
  const dailyAverage = useMemo(() => {
    if (!data) return 0;
    const totalDays = flattenedDays.length || 1;
    return Math.round(data.totalContributions / totalDays);
  }, [data, flattenedDays]);

  const handleRetry = () => {
    fetchContributions(selectedYear);
  };

  const updateTooltipPosition = useCallback(
    (event: ReactMouseEvent<HTMLDivElement>, day: ContributionDay) => {
      const container = containerRef.current;
      if (!container) {
        return;
      }

      const bounds = container.getBoundingClientRect();
      const tooltipWidth = 220;
      const tooltipHeight = 56;

      let x = event.clientX - bounds.left + 16;
      let y = event.clientY - bounds.top - tooltipHeight - 12;

      if (x + tooltipWidth > bounds.width) {
        x = bounds.width - tooltipWidth - 8;
      }
      if (x < 8) {
        x = 8;
      }
      if (y < 8) {
        y = event.clientY - bounds.top + 16;
      }

      setTooltip({
        visible: true,
        x,
        y,
        content: getTooltip(day, locale, t),
      });
    },
    [locale, t]
  );

  const handleDayEnter = useCallback(
    (event: ReactMouseEvent<HTMLDivElement>, day: ContributionDay) => {
      updateTooltipPosition(event, day);
    },
    [updateTooltipPosition]
  );

  const handleDayMove = useCallback(
    (event: ReactMouseEvent<HTMLDivElement>, day: ContributionDay) => {
      updateTooltipPosition(event, day);
    },
    [updateTooltipPosition]
  );

  const handleDayLeave = useCallback(() => {
    setTooltip((prev) => ({ ...prev, visible: false }));
  }, []);

  const currentYear = useMemo(() => new Date().getUTCFullYear(), []);

  const yearOptions = useMemo(() => {
    const years: number[] = [];
    for (let year = currentYear; year >= currentYear - 4; year -= 1) {
      years.push(year);
    }
    return years;
  }, [currentYear]);

  const handleYearChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const year = Number.parseInt(event.target.value, 10);
    if (Number.isNaN(year)) return;
    setSelectedYear(year);
  };

  const topDaysChartData = useMemo(() => {
    if (!insights || insights.topDays.length === 0) return null;

    return [
      ["Date", "Contributions", { role: "style" }],
      ...insights.topDays.map((day) => [
        numericDateFormatter.format(new Date(day.date)),
        day.contributionCount,
        day.color || "#0ea5e9",
      ]),
    ];
  }, [insights]);

  const topDaysChartOptions = useMemo(
    () => ({
      legend: { position: "none" as const },
      backgroundColor: "transparent",
      chartArea: { width: "70%", height: "70%", left: 70, right: 16 },
      bar: { groupWidth: "60%" },
      hAxis: {
        minValue: 0,
        gridlines: { color: "transparent" },
        textStyle: { color: "#475569", fontSize: 11 },
      },
      vAxis: {
        textStyle: { color: "#1e293b", fontSize: 12 },
      },
      colors: ["#0ea5e9"],
    }),
    []
  );

  const topWeeksChartData = useMemo(() => {
    if (!insights || insights.topWeeks.length === 0) return null;

    return [
      ["Week", "Contributions"],
      ...insights.topWeeks.map((week) => {
        const start = new Date(week.firstDay);
        const end = new Date(start.getTime() + 6 * DAY_IN_MS);
        return [
          `${shortDateFormatter.format(start)} – ${shortDateFormatter.format(
            end
          )}`,
          week.total,
        ];
      }),
    ];
  }, [insights, shortDateFormatter]);

  const topWeeksChartOptions = useMemo(
    () => ({
      legend: { position: "none" as const },
      backgroundColor: "transparent",
      chartArea: { width: "80%", height: "70%" },
      hAxis: {
        textStyle: { color: "#1e293b", fontSize: 12 },
      },
      vAxis: {
        minValue: 0,
        gridlines: { color: "transparent" },
        textStyle: { color: "#475569", fontSize: 11 },
      },
      colors: ["#22c55e"],
    }),
    []
  );

  const weekdayAverageChartData = useMemo(() => {
    if (!insights || insights.weekdayAverages.length === 0) return null;

    return [
      ["Day", "Average"],
      ...insights.weekdayAverages.map((weekday) => [
        weekday.label,
        weekday.average,
      ]),
    ];
  }, [insights]);

  const weekdayAverageChartOptions = useMemo(
    () => ({
      backgroundColor: "transparent",
      chartArea: { width: "70%", height: "75%" },
      legend: { position: "none" as const },
      hAxis: {
        minValue: 0,
        textStyle: { color: "#475569", fontSize: 11 },
        gridlines: { color: "transparent" },
      },
      vAxis: {
        textStyle: { color: "#1e293b", fontSize: 12 },
      },
      colors: ["#6366f1"],
    }),
    []
  );

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-[#eef3ff] to-[#e0f2fe]" />
        <div className="absolute top-[-25%] left-[-8%] h-72 w-72 rounded-full blur-3xl bg-indigo-200/45" />
        <div className="absolute bottom-[-30%] right-[-12%] h-[26rem] w-[26rem] rounded-full blur-3xl bg-sky-200/50" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_30%,rgba(14,165,233,0.12),transparent_60%)]" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel rounded-3xl shadow-[0_24px_60px_rgba(15,23,42,0.16)] overflow-hidden"
        >
          <div className="px-6 sm:px-8 py-8 border-b border-white/40 bg-gradient-to-r from-indigo-600 via-sky-500 to-cyan-400 text-white">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div>
                <div className="flex items-center gap-3">
                  <Activity className="w-6 h-6 text-emerald-400" />
                  <h2 className="text-3xl font-bold tracking-tight">
                    {t("title")}
                  </h2>
                </div>
                <p className="mt-2 text-slate-100/80">
                  {t("description")}
                </p>
              </div>
              <div className="flex flex-col items-end gap-3 sm:flex-row sm:items-center">
                <label className="flex items-center gap-2 text-sm text-slate-200">
                  <span>{t("year")}</span>
                  <div className="relative">
                    <select
                      value={selectedYear}
                      onChange={handleYearChange}
                      className="appearance-none cursor-pointer rounded-full border border-slate-700 bg-slate-800 pl-4 pr-8 py-2 text-sm font-semibold text-white shadow-inner outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30"
                    >
                      {yearOptions.map((year) => (
                        <option key={year} value={year}>
                          {year}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300" />
                  </div>
                </label>
                <a
                  href="https://github.com/davidfreixes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-800 px-4 py-2 text-sm font-semibold shadow-lg transition-colors hover:bg-emerald-400"
                >
                  <span>{t("viewProfile")}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="px-6 sm:px-8 py-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
              <div className="glass-panel rounded-2xl p-6 shadow-[0_18px_45px_rgba(15,23,42,0.14)]">
                <div className="flex items-center gap-3 mb-4">
                  <Zap className="w-6 h-6 text-emerald-500" />
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
                    {t("totalContributions")}
                  </h3>
                </div>
                <p className="text-3xl font-bold text-slate-900">
                  {data?.totalContributions ?? "—"}
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  {t("inLast12Months")}
                </p>
              </div>
              <div className="glass-panel rounded-2xl p-6 shadow-[0_18px_45px_rgba(15,23,42,0.14)]">
                <div className="flex items-center gap-3 mb-4">
                  <Flame className="w-6 h-6 text-orange-500" />
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
                    {t("currentStreak")}
                  </h3>
                </div>
                <p className="text-3xl font-bold text-slate-900">
                  {data?.currentStreak ?? "—"}{" "}
                  {typeof data?.currentStreak === "number"
                    ? data.currentStreak === 1
                      ? t("day")
                      : t("days")
                    : ""}
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  {t("latestUninterruptedSequence")}
                </p>
              </div>
              <div className="glass-panel rounded-2xl p-6 shadow-[0_18px_45px_rgba(15,23,42,0.14)]">
                <div className="flex items-center gap-3 mb-4">
                  <Activity className="w-6 h-6 text-blue-500" />
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
                    {t("longestStreak")}
                  </h3>
                </div>
                <p className="text-3xl font-bold text-slate-900">
                  {data?.longestStreak ?? "—"}{" "}
                  {typeof data?.longestStreak === "number"
                    ? data.longestStreak === 1
                      ? t("day")
                      : t("days")
                    : ""}
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  {t("bestRecordedStreak")}
                </p>
              </div>
            </div>

            {state === "loading" && (
              <div className="flex flex-col items-center justify-center py-16 text-slate-500">
                <LoaderCircle className="w-10 h-10 animate-spin mb-4" />
                <p className="text-sm font-medium">
                  {t("loading")}
                </p>
              </div>
            )}

            {state === "error" && (
              <div className="flex flex-col items-center justify-center py-16 text-center text-slate-600">
                <p className="text-base font-semibold mb-2">
                  {t("errorTitle")}
                </p>
                <p className="text-sm mb-6">
                  {error ?? t("errorMessage")}
                </p>
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-700 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  {t("retry")}
                </button>
              </div>
            )}

            {state === "success" && data && insights && (
              <>
                {showDetails ? (
                  <div className="space-y-8">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="text-2xl font-bold text-slate-900">
                          {t("detailedSummary")} {selectedYear}
                        </h3>
                        <p className="text-slate-600">
                          {t("explorePatterns")}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setTooltip((prev) => ({ ...prev, visible: false }));
                          setShowDetails(false);
                        }}
                        className="cursor-pointer inline-flex items-center justify-center px-4 sm:px-6 xl:px-8 py-2 rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 text-white font-semibold shadow-[0_15px_35px_rgba(79,70,229,0.35)] hover:-translate-y-0.5 hover:shadow-[0_22px_50px_rgba(14,165,233,0.32)] transition-all duration-300 text-sm sm:text-base"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        {t("backToCalendar")}
                      </button>
                    </div>

                    <div className="grid gap-6 lg:grid-cols-2">
                      <div className="glass-panel rounded-2xl p-6 shadow-[0_18px_45px_rgba(15,23,42,0.14)]">
                        <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
                          <Trophy className="h-5 w-5 text-amber-500" />
                          {t("top5Days")}
                        </h4>
                        {insights.topDays.length > 0 ? (
                          isClient && !isSmallScreen && topDaysChartData ? (
                            <Chart
                              chartType="BarChart"
                              width="100%"
                              height="260px"
                              data={topDaysChartData}
                              options={topDaysChartOptions}
                              loader={
                                <div className="text-sm text-slate-500">
                                  {t("loadingChart")}
                                </div>
                              }
                            />
                          ) : (
                            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {insights.topDays.map((day, index) => (
                                <li
                                  key={day.date}
                                  className="flex items-center justify-between rounded-xl border border-white/40 bg-white/70 px-4 py-3 text-sm shadow-sm"
                                >
                                  <div className="flex items-center gap-3">
                                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white font-semibold text-slate-600 shadow-sm">
                                      #{index + 1}
                                    </span>
                                    <div>
                                      <p className="font-medium text-slate-900">
                                        {numericDateFormatter.format(
                                          new Date(day.date)
                                        )}
                                      </p>
                                      <p className="text-xs text-slate-500">
                                        {numberFormatter.format(
                                          day.contributionCount
                                        )}{" "}
                                        {t("contributions")}
                                      </p>
                                    </div>
                                  </div>
                                </li>
                              ))}
                            </ol>
                          )
                        ) : (
                          <p className="text-sm text-slate-500">
                            {t("noStandoutDays")}
                          </p>
                        )}
                      </div>

                      <div className="glass-panel rounded-2xl p-6 shadow-[0_18px_45px_rgba(15,23,42,0.14)]">
                        <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
                          <CalendarRange className="h-5 w-5 text-blue-500" />
                          {t("topWeeksAndMonths")}
                        </h4>
                        <div className="grid gap-6 md:grid-cols-2">
                          <div>
                            <h5 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                              {t("weeks")}
                            </h5>
                            {insights.topWeeks.length > 0 ? (
                              isClient && !isSmallScreen && topWeeksChartData ? (
                                <Chart
                                  chartType="ColumnChart"
                                  width="100%"
                                  height="240px"
                                  data={topWeeksChartData}
                                  options={topWeeksChartOptions}
                                  loader={
                                    <div className="text-sm text-slate-500">
                                      {t("loadingChart")}
                                    </div>
                                  }
                                />
                              ) : (
                                <ul className="space-y-2 text-sm">
                                  {insights.topWeeks.map((week) => {
                                    const start = new Date(week.firstDay);
                                    const end = new Date(
                                      start.getTime() + 6 * DAY_IN_MS
                                    );
                                    return (
                                      <li
                                        key={week.firstDay}
                                        className="flex items-center justify-between rounded-lg border border-white/40 bg-white/70 px-3 py-2 shadow-sm"
                                      >
                                        <span className="text-slate-600">
                                          {shortDateFormatter.format(start)} –{" "}
                                          {shortDateFormatter.format(end)}
                                        </span>
                                        <span className="font-semibold text-slate-900">
                                          {numberFormatter.format(week.total)}
                                        </span>
                                      </li>
                                    );
                                  })}
                                </ul>
                              )
                            ) : (
                              <p className="text-sm text-slate-500">
                                {t("noStandoutWeeks")}
                              </p>
                            )}
                          </div>
                          <div>
                            <h5 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                              {t("months")}
                            </h5>
                            {insights.topMonths.length > 0 ? (
                              <ul className="space-y-2 text-sm">
                                {insights.topMonths.map((month) => (
                                  <li
                                    key={month.key}
                                    className="flex items-center justify-between rounded-lg border border-white/40 bg-white/70 px-3 py-2 shadow-sm"
                                  >
                                    <span className="text-slate-600">
                                      {month.label}
                                    </span>
                                    <span className="font-semibold text-slate-900">
                                      {numberFormatter.format(month.total)}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <p className="text-sm text-slate-500">
                                {t("noMonthsActivity")}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="glass-panel rounded-2xl p-6 shadow-[0_18px_45px_rgba(15,23,42,0.14)]">
                      <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
                        <Activity className="h-5 w-5 text-emerald-500" />
                        {t("averageByWeekday")}
                      </h4>
                      {insights.weekdayAverages.length > 0 ? (
                        isClient && !isSmallScreen && weekdayAverageChartData ? (
                          <Chart
                            chartType="BarChart"
                            width="100%"
                            height="280px"
                            data={weekdayAverageChartData}
                            options={weekdayAverageChartOptions}
                              loader={
                                <div className="text-sm text-slate-500">
                                  {t("loadingChart")}
                                </div>
                              }
                          />
                        ) : (
                          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {insights.weekdayAverages.map((weekday) => (
                              <div
                                key={weekday.key}
                                className="rounded-xl border border-white/40 bg-white/70 px-4 py-3 shadow-sm"
                              >
                                <p className="text-sm font-semibold text-slate-900">
                                  {weekday.label}
                                </p>
                                <p className="text-xs text-slate-500">
                                  {weekday.average.toLocaleString(localeCode, {
                                    minimumFractionDigits: 1,
                                    maximumFractionDigits: 1,
                                  })}{" "}
                                  {t("averageContributions")}
                                </p>
                              </div>
                            ))}
                          </div>
                        )
                      ) : (
                        <p className="text-sm text-slate-500">
                          {t("notEnoughData")}
                        </p>
                      )}
                    </div>
                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={() => {
                          setTooltip((prev) => ({ ...prev, visible: false }));
                          setShowDetails(false);
                        }}
                        className="cursor-pointer inline-flex items-center justify-center px-4 sm:px-6 xl:px-8 py-2 rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 text-white font-semibold shadow-[0_15px_35px_rgba(79,70,229,0.35)] hover:-translate-y-0.5 hover:shadow-[0_22px_50px_rgba(14,165,233,0.32)] transition-all duration-300 text-sm sm:text-base"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        {t("backToCalendar")}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="overflow-x-auto">
                      <div className="min-w-[640px]">
                        <div className="relative" ref={containerRef}>
                          {tooltip.visible && (
                            <div
                              className="pointer-events-none absolute z-20 rounded-lg bg-slate-900 px-3 py-2 text-xs font-medium text-white shadow-xl"
                              style={{
                                left: tooltip.x,
                                top: tooltip.y,
                                maxWidth: 220,
                              }}
                            >
                              {tooltip.content}
                            </div>
                          )}

                          <div
                            className="grid gap-1.5 pb-3 text-[11px] font-semibold uppercase tracking-wide text-slate-500"
                            style={{
                              gridTemplateColumns: `repeat(${data.weeks.length}, minmax(0, 1fr))`,
                            }}
                          >
                            {monthSpans.map((month, index) => (
                              <div
                                key={`${month.label}-${index}`}
                                className="truncate"
                                style={{ gridColumn: `span ${month.weeks}` }}
                              >
                                {month.label}
                              </div>
                            ))}
                          </div>

                          <div
                            className="grid gap-1.5 overflow-y-hidden h-36"
                            style={{
                              gridTemplateColumns: `repeat(${data.weeks.length}, minmax(0, 1fr))`,
                            }}
                          >
                            {data.weeks.map((week, weekIndex) => (
                              <div
                                key={`week-${weekIndex}`}
                                className="flex flex-col gap-1.5"
                              >
                                {week.contributionDays.map((day, dayIndex) => (
                                  <div
                                    key={`day-${weekIndex}-${dayIndex}`}
                                    role="presentation"
                                    aria-label={getTooltip(day, locale, t)}
                                    className="h-3.5 w-3.5 rounded-md border border-slate-200/40 transition-transform duration-150 ease-out hover:scale-110"
                                    style={{ backgroundColor: day.color }}
                                    onMouseEnter={(event) =>
                                      handleDayEnter(event, day)
                                    }
                                    onMouseMove={(event) =>
                                      handleDayMove(event, day)
                                    }
                                    onMouseLeave={handleDayLeave}
                                  />
                                ))}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-slate-600">
                      <div className="flex items-center gap-3">
                        <span className="text-slate-500">{t("less")}</span>
                        <div className="flex items-center gap-1">
                          <span className="h-3 w-6 rounded-sm border border-slate-200/60 bg-slate-200" />
                          {data.colors.map((color, index) => (
                            <span
                              key={`legend-${index}`}
                              className="h-3 w-6 rounded-sm border border-slate-200/60"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                        <span className="text-slate-500">{t("more")}</span>
                      </div>
                      <div className="text-slate-500">
                        {t("dailyAverage")}:{" "}
                        <span className="font-semibold text-slate-700">
                          {dailyAverage} {t("contributions")}
                        </span>
                      </div>
                    </div>

                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={() => {
                          setTooltip((prev) => ({ ...prev, visible: false }));
                          setShowDetails(true);
                        }}
                        className="cursor-pointer inline-flex items-center justify-center px-4 sm:px-6 xl:px-8 py-2 rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 text-white font-semibold shadow-[0_15px_35px_rgba(79,70,229,0.35)] hover:-translate-y-0.5 hover:shadow-[0_22px_50px_rgba(14,165,233,0.32)] transition-all duration-300 text-sm sm:text-base"
                      >
                        {t("viewMoreDetails")}
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
