import { useMemo } from "react";
import { useTheme } from "./useTheme";

const SERIES_LIGHT = ["#2563eb", "#0f766e", "#9333ea", "#d97706", "#db2777", "#0891b2", "#65a30d", "#ea580c"];
const SERIES_DARK = ["#60a5fa", "#2dd4bf", "#c084fc", "#fbbf24", "#f472b6", "#22d3ee", "#a3e635", "#fb923c"];

const PALETTES = {
  light: {
    series: SERIES_LIGHT,
    grid: "#e2e8f0",
    axis: "#cbd5e1",
    tick: "#64748b",
    muted: "#94a3b8",
    dotFill: "#ffffff",
    surface: "#ffffff",
    border: "#e2e8f0",
    text: "#0f172a",
    textSecondary: "#475569",
  },
  dark: {
    series: SERIES_DARK,
    grid: "#2d3b57",
    axis: "#5f7399",
    tick: "#97a6bf",
    muted: "#64748b",
    dotFill: "#131c2e",
    surface: "#131c2e",
    border: "#2d3b57",
    text: "#e8eef8",
    textSecondary: "#b8c4d8",
  },
};

export function useChartTheme () {
  const { resolvedTheme } = useTheme ();

  return useMemo (() => {
    const p = PALETTES[resolvedTheme] ?? PALETTES.light;

    return {
      ...p,
      tooltip: {
        content: {
          backgroundColor: p.surface,
          border: `1px solid ${p.border}`,
          borderRadius: 12,
          color: p.text,
          boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.15)",
        },
        label: { color: p.text, fontWeight: 600 },
        item: { color: p.textSecondary },
      },
    };
  }, [resolvedTheme]);
}