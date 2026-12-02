import { PASSWORD_RULES } from "../../utils/constants";

// Barra de seguridad y lista de requisitos de la contraseña (PASSWORD_RULES, las mismas reglas que valida el backend).
// No muestra nada hasta que se empieza a escribir
export default function PasswordStrengthMeter ({ password, className = "" }) {
    if (!password) return null;

    const checks = PASSWORD_RULES.map (rule => ({ ...rule, passed: rule.test (password) }));
    const passedCount = checks.filter (rule => rule.passed).length;
    const total = PASSWORD_RULES.length;

    const label = passedCount <= 2 ? "Débil" : passedCount <= 4 ? "Media" : passedCount < total ? "Casi lista" : "Segura";
    const color = passedCount <= 2 ? "bg-red-500" : passedCount <= 4 ? "bg-amber-500" : passedCount < total ? "bg-blue-500" : "bg-green-600";

    return (
        <div className={`space-y-3 rounded-xl border border-border bg-surface-alt p-4 ${className}`}>
            <div className="flex items-center justify-between text-xs font-medium">
                <span className="text-text-secondary">Seguridad de la contraseña</span>
                <span className={passedCount === total ? "font-semibold text-green-700" : "text-text-secondary"}>{label}</span>
            </div>

            <div className="h-1.5 w-full overflow-hidden rounded-full bg-border" aria-hidden="true">
                <div className={`h-full transition-all duration-300 ${color}`} style={{ width: `${(passedCount / total) * 100}%` }}/>
            </div>

            <ul className="grid gap-1.5 text-xs sm:grid-cols-2">
                {checks.map (rule => (
                    <li key={rule.id} className={`flex items-center gap-2 transition-colors ${rule.passed ? "font-medium text-green-700" : "text-text-muted"}`}>
                        <span aria-hidden="true">{rule.passed ? "✓" : "•"}</span>
                        <span>{rule.label}<span className="sr-only">{rule.passed ? " (cumplido)" : " (pendiente)"}</span></span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
