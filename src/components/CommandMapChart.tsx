"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export type CheckpointId = "gate" | "north" | "central" | "east";

export interface PatrolCheckpoint {
  id: CheckpointId;
  label: string;
  shortLabel: string;
  time: string;
  status: string;
  statusTone: "verified" | "offline" | "next";
  detail: string;
  coord: [number, number];
  sector: string;
}

export const PATROL_CHECKPOINTS: PatrolCheckpoint[] = [
  {
    id: "gate",
    label: "Main Gate Post",
    shortLabel: "Main Gate",
    time: "21:50",
    status: "Confirmed on post",
    statusTone: "verified",
    detail: "No-flash handover check logged at dusk",
    coord: [16.2, 68.4],
    sector: "Gatehouse A",
  },
  {
    id: "north",
    label: "North Ridge",
    shortLabel: "North Ridge",
    time: "22:08",
    status: "Synced",
    statusTone: "verified",
    detail: "Private photo and timestamp verified on route",
    coord: [29.2, 71.6],
    sector: "North Sector",
  },
  {
    id: "central",
    label: "Central Junction",
    shortLabel: "Central Junction",
    time: "22:14",
    status: "Queued offline (in development)",
    statusTone: "offline",
    detail: "Queued safely on device during weak cellular signal",
    coord: [55.2, 54.2],
    sector: "Sector B",
  },
  {
    id: "east",
    label: "East Cul-de-sac",
    shortLabel: "East Cul-de-sac",
    time: "22:18",
    status: "Next window",
    statusTone: "next",
    detail: "Expected check-in window 22:15–22:28",
    coord: [77.3, 65.5],
    sector: "East Perimeter",
  },
];

// Coordinates traced cleanly along the architectural street path of command-patrol-map.webp
const PRIMARY_PATROL_COORDS: [number, number][] = [
  [16.2, 68.4],
  [29.2, 71.6],
  [30.8, 44.8],
  [31.7, 39.2],
  [57.2, 36.1],
  [54.6, 48.6],
  [55.2, 54.2],
  [77.3, 65.5],
];

interface CommandMapChartProps {
  selectedId: CheckpointId;
  onSelect: (id: CheckpointId) => void;
  compact?: boolean;
  className?: string;
}

export function CommandMapChart({
  selectedId,
  onSelect,
  compact = false,
  className,
}: CommandMapChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<import("echarts/core").ECharts | null>(null);
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;
  const selectedIdRef = useRef(selectedId);
  selectedIdRef.current = selectedId;

  useEffect(() => {
    let disposed = false;
    let started = false;
    let resizeObserver: ResizeObserver | null = null;
    let ioObserver: IntersectionObserver | null = null;
    const container = containerRef.current;
    if (!container) return;

    async function initChart() {
      if (started || disposed || !containerRef.current) return;
      if (containerRef.current.clientWidth === 0 || containerRef.current.clientHeight === 0) {
        return;
      }
      started = true;
      const [
        echarts,
        { LinesChart, EffectScatterChart },
        { GridComponent, TooltipComponent },
        { CanvasRenderer },
      ] = await Promise.all([
        import("echarts/core"),
        import("echarts/charts"),
        import("echarts/components"),
        import("echarts/renderers"),
      ]);

      if (
        disposed ||
        !containerRef.current ||
        containerRef.current.clientWidth === 0 ||
        containerRef.current.clientHeight === 0
      ) {
        return;
      }

      echarts.use([LinesChart, EffectScatterChart, GridComponent, TooltipComponent, CanvasRenderer]);

      const chart = echarts.init(containerRef.current, undefined, { renderer: "canvas" });
      chartRef.current = chart;

      const buildOption = (activeId: CheckpointId) => {
        const reduceMotion =
          window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
        const activeCp =
          PATROL_CHECKPOINTS.find((cp) => cp.id === activeId) ?? PATROL_CHECKPOINTS[0];

        return {
          animationDurationUpdate: reduceMotion ? 0 : 280,
          grid: { left: 0, right: 0, top: 0, bottom: 0, containLabel: false },
          xAxis: { type: "value" as const, min: 0, max: 100, show: false },
          yAxis: { type: "value" as const, min: 0, max: 100, show: false },
          tooltip: {
            trigger: "item" as const,
            confine: true,
            backgroundColor: "rgba(16, 19, 17, 0.94)",
            borderColor: "#3D453D",
            borderWidth: 1,
            padding: [8, 12],
            textStyle: {
              color: "#F5F5EF",
              fontFamily: "Inter, system-ui, sans-serif",
              fontSize: 12,
            },
            formatter: (params: { data?: { cp?: PatrolCheckpoint } }) => {
              const cp = params?.data?.cp;
              if (!cp) return "";
              return [
                `<div style="font-weight:600;color:#F5F5EF;margin-bottom:2px;">${cp.label}</div>`,
                `<div style="color:#B5CF84;font-size:11px;font-weight:600;">${cp.time} · ${cp.status}</div>`,
                `<div style="color:#C2C8BC;font-size:11px;margin-top:2px;">${cp.sector}</div>`,
              ].join("");
            },
          },
          series: [
            {
              name: "Patrol Route Pulse",
              type: "lines" as const,
              coordinateSystem: "cartesian2d" as const,
              polyline: true,
              silent: true,
              zlevel: 1,
              data: [{ coords: PRIMARY_PATROL_COORDS }],
              lineStyle: {
                color: "rgba(181, 207, 132, 0.48)",
                width: 2,
                curveness: 0,
              },
              effect: {
                show: !reduceMotion,
                period: 6,
                trailLength: 0.34,
                symbol: "circle",
                symbolSize: compact ? 5 : 6.5,
                color: "#B5CF84",
              },
            },
            {
              name: "Checkpoints",
              type: "effectScatter" as const,
              coordinateSystem: "cartesian2d" as const,
              zlevel: 2,
              rippleEffect: {
                brushType: "stroke" as const,
                scale: compact ? 2.6 : 3.2,
                period: 4,
              },
              showEffectOn: "render" as const,
              data: PATROL_CHECKPOINTS.map((cp) => {
                const isSelected = cp.id === activeId;
                const baseColor =
                  cp.statusTone === "next"
                    ? "#F59E0B"
                    : cp.statusTone === "offline"
                      ? "#60A5FA"
                      : "#B5CF84";
                return {
                  name: cp.shortLabel,
                  cp,
                  value: [cp.coord[0], cp.coord[1]],
                  symbolSize: isSelected ? (compact ? 11 : 14) : compact ? 7.5 : 9,
                  rippleEffect: {
                    scale: isSelected && !reduceMotion ? (compact ? 2.8 : 3.5) : 1,
                  },
                  itemStyle: {
                    color: baseColor,
                    borderColor: isSelected ? "#F5F5EF" : "#0B0D0E",
                    borderWidth: isSelected ? 2 : 1.5,
                    shadowBlur: isSelected ? 12 : 4,
                    shadowColor: baseColor,
                  },
                };
              }),
              label: {
                show: !compact,
                position: "top" as const,
                distance: 8,
                formatter: (p: { data?: { cp?: PatrolCheckpoint } }) =>
                  p.data?.cp?.id === activeCp.id ? p.data.cp.shortLabel : "",
                backgroundColor: "rgba(16, 19, 17, 0.88)",
                borderColor: "rgba(181, 207, 132, 0.55)",
                borderWidth: 1,
                borderRadius: 4,
                padding: [3, 7],
                color: "#F5F5EF",
                fontSize: 11,
                fontWeight: 600,
              },
            },
          ],
        };
      };

      chart.setOption(buildOption(selectedIdRef.current));

      chart.on("click", (params: unknown) => {
        const p = params as { data?: { cp?: PatrolCheckpoint } };
        if (p?.data?.cp?.id) {
          onSelectRef.current(p.data.cp.id);
        }
      });

      if (typeof ResizeObserver !== "undefined" && containerRef.current) {
        resizeObserver = new ResizeObserver(() => {
          const el = containerRef.current;
          if (disposed || !el || el.clientWidth === 0 || el.clientHeight === 0) return;
          if (!chart.isDisposed()) {
            chart.resize();
          }
        });
        resizeObserver.observe(containerRef.current);
      }
    }

    let waitVisibleObserver: ResizeObserver | null = null;
    const rect = container.getBoundingClientRect();
    if (
      (rect.top <= window.innerHeight + 360 || typeof IntersectionObserver === "undefined") &&
      container.clientWidth > 0 &&
      container.clientHeight > 0
    ) {
      initChart();
    } else if (typeof IntersectionObserver !== "undefined" && container.clientWidth > 0) {
      ioObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            ioObserver?.disconnect();
            initChart();
          }
        },
        { rootMargin: "360px 0px" }
      );
      ioObserver.observe(container);
    } else if (typeof ResizeObserver !== "undefined") {
      waitVisibleObserver = new ResizeObserver(() => {
        if (!disposed && container.clientWidth > 0 && container.clientHeight > 0) {
          waitVisibleObserver?.disconnect();
          waitVisibleObserver = null;
          initChart();
        }
      });
      waitVisibleObserver.observe(container);
    }

    return () => {
      disposed = true;
      ioObserver?.disconnect();
      waitVisibleObserver?.disconnect();
      resizeObserver?.disconnect();
      if (chartRef.current) {
        if (!chartRef.current.isDisposed()) {
          chartRef.current.dispose();
        }
        chartRef.current = null;
      }
    };
  }, [compact]);

  // Sync chart highlight smoothly whenever selectedId changes
  useEffect(() => {
    const chart = chartRef.current;
    const el = containerRef.current;
    if (!chart || chart.isDisposed() || !el || el.clientWidth === 0 || el.clientHeight === 0) {
      return;
    }
    const reduceMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const activeCp =
      PATROL_CHECKPOINTS.find((cp) => cp.id === selectedId) ?? PATROL_CHECKPOINTS[0];

    chart.setOption({
      series: [
        {},
        {
          data: PATROL_CHECKPOINTS.map((cp) => {
            const isSelected = cp.id === selectedId;
            const baseColor =
              cp.statusTone === "next"
                ? "#F59E0B"
                : cp.statusTone === "offline"
                  ? "#60A5FA"
                  : "#B5CF84";
            return {
              name: cp.shortLabel,
              cp,
              value: [cp.coord[0], cp.coord[1]],
              symbolSize: isSelected ? (compact ? 11 : 14) : compact ? 7.5 : 9,
              rippleEffect: {
                scale: isSelected && !reduceMotion ? (compact ? 2.8 : 3.5) : 1,
              },
              itemStyle: {
                color: baseColor,
                borderColor: isSelected ? "#F5F5EF" : "#0B0D0E",
                borderWidth: isSelected ? 2 : 1.5,
                shadowBlur: isSelected ? 12 : 4,
                shadowColor: baseColor,
              },
            };
          }),
          label: {
            formatter: (p: { data?: { cp?: PatrolCheckpoint } }) =>
              p.data?.cp?.id === activeCp.id ? p.data.cp.shortLabel : "",
          },
        },
      ],
    });
  }, [selectedId, compact]);

  const active =
    PATROL_CHECKPOINTS.find((cp) => cp.id === selectedId) ?? PATROL_CHECKPOINTS[0];

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-[#09090B]",
        compact
          ? "aspect-[1024/580] rounded-[10px] border border-white/[0.08]"
          : "aspect-[16/9] lg:aspect-[21/9.2] max-h-[500px]",
        className
      )}
    >
      <img
        src="/images/command-patrol-map.webp"
        srcSet="/images/command-patrol-map-800.webp 800w, /images/command-patrol-map.webp 1024w"
        sizes={compact ? "(min-width: 1024px) 38vw, 90vw" : "(min-width: 1024px) 42vw, 92vw"}
        alt="Oakridge Estate sample patrol routing map showing Main Gate Post, North Ridge, Central Junction, and East Cul-de-sac checkpoints"
        width={1024}
        height={580}
        loading="eager"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover select-none pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_54%,rgba(9,9,11,0.55)_100%)]"
      />
      <div
        ref={containerRef}
        role="img"
        aria-label="Interactive patrol route visualization over the Oakridge estate map"
        className="absolute inset-0 h-full w-full"
      />

      {!compact && (
        <div className="pointer-events-none absolute bottom-2.5 left-2.5 right-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="rounded-[6px] border border-white/[0.12] bg-[#09090B]/88 px-2.5 py-1 text-[0.6875rem] text-[#F5F5EF]">
            <span className="font-semibold text-[#B5CF84]">{active.shortLabel}</span>
            <span className="mx-1.5 text-[#555F55]">·</span>
            <span className="bc-tabular">{active.time}</span>
          </div>
          <div className="hidden sm:flex items-center gap-3 rounded-[6px] border border-white/[0.12] bg-[#09090B]/88 px-2.5 py-1 text-[0.6875rem] text-[#B8BEB5]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B5CF84]" /> Synced
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#60A5FA]" /> Offline queue (in dev)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" /> Next
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
