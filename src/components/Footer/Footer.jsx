import { Link } from "react-router";
import BrandMark from "../BrandMark/BrandMark";

// Datos del pie de página. Se editan acá: no hay nada escrito dentro del componente
const SITE_NAME = "RedAT";
const SITE_TAGLINE = "Red de Acompañamiento Terapéutico";

// Solo rutas públicas que existen hoy. Para sumar una página (términos, contacto, ayuda...), agregá un objeto { to, label }
const DEFAULT_LINKS = [
  { to: "/", label: "Inicio" },
  { to: "/registerClient", label: "Busco acompañamiento" },
  { to: "/registerAT", label: "Soy profesional AT" },
];

const LINK_STYLE = "rounded text-sm text-text-secondary transition-colors hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30";

/**
 * Pie de página.
 *  - variant="full" (por defecto): marca, enlaces y derechos. Para el inicio y las páginas públicas.
 *  - variant="compact": marca y derechos, sin enlaces. Para las páginas con sesión (la monta AppLayout), que ya tienen la barra de navegación.
 * Solo debe haber un <footer> por página.
 */
export default function Footer ({ variant = "full", links = DEFAULT_LINKS, className = "" }) {
    const year = new Date ().getFullYear ();
    const showLinks = variant !== "compact" && links.length > 0;

    return (
        <footer className={`border-t border-border bg-surface ${className}`}>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center sm:justify-between">
                    <Link to="/" aria-label={`${SITE_NAME}, ir al inicio`} className="inline-flex w-fit items-center gap-3 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30">
                        <BrandMark className="h-9 w-9"/>
                        <span>
                            <span className="block text-lg font-extrabold leading-tight tracking-tight text-text">{SITE_NAME}</span>
                            <span className="block text-[11px] tracking-wide text-text-secondary">{SITE_TAGLINE}</span>
                        </span>
                    </Link>
                    {showLinks && (
                        <nav aria-label="Enlaces del sitio">
                            <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0">
                                {links.map (link => (
                                    <li key={link.to}>
                                        <Link to={link.to} className={LINK_STYLE}>
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    )}
                </div>
                <p className="border-t border-border py-4 text-xs text-text-muted">
                    © {year} {SITE_NAME}. Todos los derechos reservados
                </p>
            </div>
        </footer>
    );
}