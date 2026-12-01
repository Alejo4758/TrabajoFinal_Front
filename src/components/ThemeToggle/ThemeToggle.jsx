import { useTheme } from "../../hooks/useTheme";

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

function MonitorIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}

const OPTIONS = [
  { value: "system", label: "Sistema", Icon: MonitorIcon },
  { value: "light", label: "Claro", Icon: SunIcon },
  { value: "dark", label: "Oscuro", Icon: MoonIcon },
];

/**
 * Selector de tema.
 *  - variant="icon" (por defecto): un botón que alterna claro / oscuro. Ideal para la barra de navegación.
 *  - variant="segmented": tres opciones (Sistema, Claro, Oscuro). Ideal para un menú o una pantalla de ajustes.
 *  - unstyled: sin estilos propios (solo className), para reutilizar los de otros botones de ícono, como los de la Navbar.
 */
export default function ThemeToggle({ variant = "icon", unstyled = false, className = "" }) {
  const { theme, isDark, setTheme } = useTheme();

  if (variant === "segmented") {
    return (
      <div role="group" aria-label="Tema de la aplicación" className={`inline-flex rounded-lg border border-border bg-surface-alt p-1 ${className}`}>
        {OPTIONS.map(({ value, label, Icon }) => {
          const selected = theme === value;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={selected}
              onClick={() => setTheme(value)}
              className={`cursor-pointer flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                selected ? "bg-surface text-text shadow-sm" : "text-text-secondary hover:text-text"
              }`}
            >
              <Icon/>
              {label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <button
      type="button"
      // Etiqueta fija + aria-pressed: el lector de pantalla anuncia "Modo oscuro, activado / no activado"
      aria-label="Modo oscuro"
      aria-pressed={isDark}
      title={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={
        unstyled
          ? className
          : `inline-flex size-10 items-center justify-center rounded-lg text-text-secondary transition hover:bg-surface-alt hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer ${className}`
      }
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
