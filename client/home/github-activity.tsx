"use client";

import axios from "axios";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type {
  ChangeEvent,
  MouseEvent as ReactMouseEvent,
} from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Flame,
  LoaderCircle,
  RefreshCw,
  Zap,
} from "lucide-react";

import type { ContributionCalendar, ContributionDay } from "@/lib/github/types";

type FetchState = "loading" | "success" | "error";

interface TooltipState {
  visible: boolean;
  x: number;
  y: number;
  content: string;
}

const dateFormatter = new Intl.DateTimeFormat("es-ES", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
});

function getTooltip(day: ContributionDay) {
  const formattedDate = dateFormatter.format(new Date(day.date));
  const contributions =
    day.contributionCount === 1
      ? "1 contribución"
      : `${day.contributionCount} contribuciones`;

  return `${contributions} • ${formattedDate}`;
}

function getDateRangeForYear(year: number) {
  const from = new Date(Date.UTC(year, 0, 1));
  const to = new Date(Date.UTC(year + 1, 0, 1));
  return { from, to };
}

export default function GithubActivity() {
  const [state, setState] = useState<FetchState>("loading");
  const [data, setData] = useState<ContributionCalendar | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState(() =>
    new Date().getUTCFullYear()
  );
  const controllerRef = useRef<AbortController | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false,
    x: 0,
    y: 0,
    content: "",
  });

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
        err instanceof Error ? err.message : "No se pudo cargar la actividad.";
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
        content: getTooltip(day),
      });
    },
    []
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

  const currentYear = useMemo(
    () => new Date().getUTCFullYear(),
    []
  );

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

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-blue-50/60 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white/80 backdrop-blur rounded-3xl shadow-xl border border-slate-100 overflow-hidden"
        >
          <div className="px-6 sm:px-8 py-8 border-b border-slate-100 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div>
                <div className="flex items-center gap-3">
                  <Activity className="w-6 h-6 text-emerald-400" />
                  <h2 className="text-3xl font-bold tracking-tight">
                    GitHub Activity
                  </h2>
                </div>
                <p className="mt-2 text-slate-100/80">
                  Visualiza tus contribuciones anuales con el estilo del
                  calendario oficial de GitHub.
                </p>
              </div>
              <div className="flex flex-col items-end gap-3 sm:flex-row sm:items-center">
                <label className="flex items-center gap-2 text-sm text-slate-200">
                  <span>Año</span>
                  <select
                    value={selectedYear}
                    onChange={handleYearChange}
                    className="cursor-pointer rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-semibold text-white shadow-inner outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30"
                  >
                    {yearOptions.map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </label>
                <a
                  href="https://github.com/davidfreixes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold shadow-lg transition-colors hover:bg-emerald-400"
                >
                  <span>Ver perfil</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="px-6 sm:px-8 py-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <Zap className="w-6 h-6 text-emerald-500" />
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
                    Contribuciones totales
                  </h3>
                </div>
                <p className="text-3xl font-bold text-slate-900">
                  {data?.totalContributions ?? "—"}
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  En los últimos 12 meses
                </p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <Flame className="w-6 h-6 text-orange-500" />
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
                    Racha actual
                  </h3>
                </div>
                <p className="text-3xl font-bold text-slate-900">
                  {data?.currentStreak ?? "—"} días
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  Última secuencia sin interrupciones
                </p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <Activity className="w-6 h-6 text-blue-500" />
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
                    Mejor racha
                  </h3>
                </div>
                <p className="text-3xl font-bold text-slate-900">
                  {data?.longestStreak ?? "—"} días
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  Mejor secuencia registrada
                </p>
              </div>
            </div>

            {state === "loading" && (
              <div className="flex flex-col items-center justify-center py-16 text-slate-500">
                <LoaderCircle className="w-10 h-10 animate-spin mb-4" />
                <p className="text-sm font-medium">
                  Cargando contribuciones desde GitHub…
                </p>
              </div>
            )}

            {state === "error" && (
              <div className="flex flex-col items-center justify-center py-16 text-center text-slate-600">
                <p className="text-base font-semibold mb-2">
                  No pudimos cargar la actividad.
                </p>
                <p className="text-sm mb-6">
                  {error ?? "Intenta de nuevo en unos segundos."}
                </p>
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-700 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  Reintentar
                </button>
              </div>
            )}

            {state === "success" && data && (
              <div className="space-y-6">
                <div className="overflow-x-auto">
                  <div className="min-w-[640px]">
                    <div
                      className="relative"
                      ref={containerRef}
                    >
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
                        className="grid gap-1.5"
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
                                aria-label={getTooltip(day)}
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
                    <span className="text-slate-500">Menos</span>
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
                    <span className="text-slate-500">Más</span>
                  </div>
                  <div className="text-slate-500">
                    Promedio diario:{" "}
                    <span className="font-semibold text-slate-700">
                      {dailyAverage} contribuciones
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
