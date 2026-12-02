import { Link } from "react-router";
import BrandMark from "../BrandMark/BrandMark";
import Icon from "../Icon/Icon";

// Marco de las páginas públicas de la cuenta (olvidé mi contraseña, restablecer contraseña): logo, "Volver al inicio"
// y el contenido centrado. Mismo diseño que el login
export default function AuthLayout ({ children, maxWidth = "max-w-md" }) {
    return (
        <main className="relative min-h-screen overflow-hidden bg-background font-sans">
            <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
                <header className="flex items-center justify-between py-5">
                    <Link to="/" className="flex items-center gap-3">
                        <BrandMark/>
                        <span className="text-xl font-extrabold tracking-tight text-text">RedAT</span>
                    </Link>
                    <Link to="/" className="flex items-center gap-2 text-sm font-medium text-text-secondary transition hover:text-primary">
                        <Icon name="arrow" className="h-4 w-4"/> Volver al inicio
                    </Link>
                </header>

                <section className="flex flex-1 items-center justify-center py-10">
                    <div className={`w-full ${maxWidth}`}>{children}</div>
                </section>
            </div>
        </main>
    );
}

// Tarjeta de resultado (enviado, listo, enlace vencido) con un ícono arriba
export function ResultCard ({ tone = "success", title, children, role = "status" }) {
    const toneClass = tone === "success" ? "bg-primary/10 text-primary" : "bg-red-50 text-red-600";

    return (
        <div role={role} className="rounded-3xl border border-border bg-surface p-8 text-center shadow-xl shadow-primary/5">
            <div className={`mx-auto mb-5 grid size-14 place-items-center rounded-full ${toneClass}`} aria-hidden="true">
                {tone === "success" ? (
                    <svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4 4L19 6"/></svg>
                ) : (
                    <svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8v5M12 16.5v.5"/><circle cx="12" cy="12" r="9"/></svg>
                )}
            </div>
            <h1 className="m-0 text-2xl font-bold text-text">{title}</h1>
            {children}
        </div>
    );
}

export const PRIMARY_BUTTON = "mt-6 inline-block rounded-xl bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primary-hover";

export function SubmitButton ({ loading, children, loadingText }) {
    return (
        <button type="submit" disabled={loading}
            className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 font-semibold text-white shadow-lg shadow-primary/20 transition focus:outline-none focus:ring-2 focus:ring-primary/30 ${loading ? "cursor-not-allowed bg-primary/70" : "cursor-pointer bg-primary hover:-translate-y-0.5 hover:bg-primary-hover"}`}
        >
            {loading && (
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity=".3" strokeWidth="3"/>
                    <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                </svg>
            )}
            {loading ? loadingText : children}
        </button>
    );
}

// Botón "Mostrar / Ocultar" de los campos de contraseña
export function ShowPasswordToggle ({ shown, onToggle }) {
    return (
        <button type="button" onClick={onToggle} aria-pressed={shown} className="cursor-pointer rounded-lg px-3 py-1.5 text-sm font-medium text-primary transition hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary/30">
            {shown ? "Ocultar" : "Mostrar"}
        </button>
    );
}
