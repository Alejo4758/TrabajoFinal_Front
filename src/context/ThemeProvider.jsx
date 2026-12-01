import { useCallback, useEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { ThemeContext } from "./ThemeContext";

export const THEME_STORAGE_KEY = "redat_theme";
export const THEMES = ["light", "dark", "system"];

const DARK_QUERY = "(prefers-color-scheme: dark)";
// Color de la barra del navegador en móviles (meta theme-color); coincide con --color-background
const THEME_COLORS = { light: "#f8fafc", dark: "#0b1220" };

function readStoredTheme() {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return THEMES.includes(value) ? value : "system";
  } catch {
    // Almacenamiento bloqueado (modo privado, políticas del navegador): se usa el tema del sistema
    return "system";
  }
}

function systemPrefersDark() {
  return typeof window !== "undefined" && window.matchMedia?.(DARK_QUERY).matches === true;
}

// Aplica el tema al documento. El script de index.html hace lo mismo antes del primer render para evitar el parpadeo.
function applyTheme(resolved) {
  const root = document.documentElement;
  root.classList.toggle("dark", resolved === "dark");

  let meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "theme-color";
    document.head.appendChild(meta);
  }
  meta.content = THEME_COLORS[resolved];
}

// Cambia el tema sin que titilen los elementos que tienen transition (por ejemplo, los botones con transition-all):
// mientras dura el cambio se desactivan sus transiciones (clase theme-switching, ver index.css) para que todo
// cambie junto. Si el navegador soporta View Transitions, la página entera se funde suavemente de un tema al otro.
function switchTheme(update) {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;

  root.classList.add("theme-switching");
  const done = () => root.classList.remove("theme-switching");

  if (!reduceMotion && typeof document.startViewTransition === "function") {
    document.startViewTransition(update).finished.finally(done);
    return;
  }

  update();
  void root.offsetHeight; // fuerza a aplicar los estilos nuevos con las transiciones todavía desactivadas
  requestAnimationFrame(done);
}

export default function ThemeProvider({ children }) {
  // "light" | "dark" | "system": lo que eligió la persona
  const [theme, setThemeState] = useState(readStoredTheme);
  const [systemDark, setSystemDark] = useState(systemPrefersDark);

  // "light" | "dark": lo que realmente se muestra
  const resolvedTheme = theme === "system" ? (systemDark ? "dark" : "light") : theme;

  // Si el sistema cambia (por ejemplo, modo oscuro automático al atardecer), se refleja al instante
  useEffect(() => {
    const media = window.matchMedia?.(DARK_QUERY);
    if (!media) return undefined;

    const onChange = (event) => setSystemDark(event.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  // Si se cambia el tema en otra pestaña, esta se actualiza
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === THEME_STORAGE_KEY) setThemeState(readStoredTheme());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Cubre los cambios que no vienen del botón (el sistema cambia de tema, otra pestaña). Si el botón ya aplicó el tema, solo ajusta theme-color
  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    if (isDark === (resolvedTheme === "dark")) applyTheme(resolvedTheme);
    else switchTheme(() => applyTheme(resolvedTheme));
  }, [resolvedTheme]);

  const setTheme = useCallback((next) => {
    if (!THEMES.includes(next)) return;

    const nextResolved = next === "system" ? (systemDark ? "dark" : "light") : next;
    if (nextResolved === resolvedTheme) {
      setThemeState(next); // cambia la preferencia pero no lo que se ve: no hace falta animar nada
    } else {
      switchTheme(() => {
        // Primero la clase, así el efecto de abajo ve el documento ya actualizado; después React re-renderiza
        // (gráficos, aria-pressed...) dentro del mismo cambio
        applyTheme(nextResolved);
        flushSync(() => setThemeState(next));
      });
    }
    try {
      if (next === "system") localStorage.removeItem(THEME_STORAGE_KEY);
      else localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // No se pudo guardar: el cambio vale para esta sesión
    }
  }, [systemDark, resolvedTheme]);

  const value = useMemo(
    () => ({ theme, resolvedTheme, setTheme, isDark: resolvedTheme === "dark" }),
    [theme, resolvedTheme, setTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
