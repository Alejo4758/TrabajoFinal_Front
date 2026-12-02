import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import FormField from "../../components/FormField/FormField";
import Icon from "../../components/Icon/Icon";
import PasswordStrengthMeter from "../../components/PasswordStrengthMeter/PasswordStrengthMeter";
import AuthLayout, { PRIMARY_BUTTON, ResultCard, ShowPasswordToggle, SubmitButton } from "../../components/AuthLayout/AuthLayout";
import { useAuth } from "../../hooks/useAuth";
import { checkResetToken, resetPassword } from "../../services/passwordService";
import { isStrongPassword } from "../../utils/constants";

const validate = ({ password, confirmPassword }) => {
    const errors = {};
    if (!password) errors.password = "La contraseña es obligatoria";
    else if (!isStrongPassword (password)) errors.password = "La contraseña no cumple con todos los requisitos de seguridad";
    if (!confirmPassword) errors.confirmPassword = "Confirmá tu contraseña";
    else if (password !== confirmPassword) errors.confirmPassword = "Las contraseñas no coinciden";
    return errors;
};

// Página del enlace que llega por correo (/restablecer-contrasena/:token). Es pública, como la de la invitación:
// primero se revisa que el enlace siga vigente y después se elige la contraseña nueva
export default function ResetPassword () {
    const { token } = useParams ();
    const { isAuthenticated, logout } = useAuth ();

    const [status, setStatus] = useState ("loading"); // loading | invalid | unavailable | ready | done
    const [loadError, setLoadError] = useState ("");
    const [form, setForm] = useState ({ password: "", confirmPassword: "" });
    const [errors, setErrors] = useState ({});
    const [serverError, setServerError] = useState ("");
    const [sending, setSending] = useState (false);
    const [showPassword, setShowPassword] = useState (false);
    const [attempt, setAttempt] = useState (0);

    useEffect (() => {
        let cancelled = false;
        const load = async () => {
            setStatus ("loading");
            try {
                await checkResetToken (token);
                if (!cancelled) setStatus ("ready");
            } catch (err) {
                if (cancelled) return;
                // Sin conexión o demasiados pedidos no dicen nada sobre el enlace: se puede reintentar
                if (err.code === "invalid_token") setStatus ("invalid");
                else {
                    setLoadError (err.message);
                    setStatus ("unavailable");
                }
            }
        };
        load ();
        return () => { cancelled = true; };
    }, [token, attempt]);

    const handleChange = event => {
        const { name, value } = event.target;
        setForm (prev => ({ ...prev, [name]: value }));
        setErrors (prev => ({ ...prev, [name]: "" }));
        setServerError ("");
    };

    const handleSubmit = async event => {
        event.preventDefault ();
        const found = validate (form);
        setErrors (found);
        const first = Object.keys (found)[0];
        if (first) {
            document.getElementById (first)?.focus ();
            return;
        }

        setSending (true);
        setServerError ("");
        try {
            await resetPassword (token, form.password);
            // La sesión abierta en este navegador (si había una) se cierra: así "Iniciar sesión" lleva al login
            if (isAuthenticated) logout ();
            setStatus ("done");
        } catch (err) {
            if (err.code === "invalid_token") setStatus ("invalid");
            else if (err.code === "same_password") setErrors ({ password: err.message });
            else setServerError (err.message || "No pudimos cambiar tu contraseña. Intentá nuevamente.");
        } finally {
            setSending (false);
        }
    };

    return (
        <AuthLayout>
            {status === "loading" && (
                <p role="status" className="text-center text-text-secondary">Verificando el enlace...</p>
            )}

            {status === "invalid" && (
                <ResultCard tone="error" role="alert" title="El enlace no es válido o venció">
                    <p className="m-0 mt-3 text-text-secondary">Los enlaces para restablecer la contraseña duran 1 hora y sirven una sola vez. Pedí uno nuevo.</p>
                    <Link to="/olvide-contrasena" className={PRIMARY_BUTTON}>Pedir un enlace nuevo</Link>
                </ResultCard>
            )}

            {status === "unavailable" && (
                <ResultCard tone="error" role="alert" title="No pudimos verificar el enlace">
                    <p className="m-0 mt-3 text-text-secondary">{loadError || "Intentá nuevamente en unos minutos."}</p>
                    <button type="button" onClick={() => setAttempt (n => n + 1)} className={`cursor-pointer ${PRIMARY_BUTTON}`}>Reintentar</button>
                </ResultCard>
            )}

            {status === "done" && (
                <ResultCard title="Tu contraseña se restableció">
                    <p className="m-0 mt-3 text-text-secondary">Ya podés iniciar sesión con tu contraseña nueva.</p>
                    <Link to="/login" className={PRIMARY_BUTTON}>Iniciar sesión</Link>
                </ResultCard>
            )}

            {status === "ready" && (
                <>
                    <div className="mb-8 text-center">
                        <h1 className="m-0 text-3xl font-extrabold tracking-tight text-text sm:text-4xl">
                            Elegí una <span className="text-primary">contraseña nueva</span>
                        </h1>
                        <p className="m-0 mt-3 text-text-secondary">Tiene que ser distinta de la que usabas.</p>
                    </div>
                    <div className="rounded-3xl border border-border bg-surface p-6 shadow-xl shadow-primary/5 sm:p-8">
                        <form onSubmit={handleSubmit} noValidate className="space-y-5">
                            {serverError && (
                                <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-center text-sm text-red-600">{serverError}</div>
                            )}
                            <FormField id="password" name="password" type={showPassword ? "text" : "password"} label="Contraseña nueva" placeholder="Ingresá tu contraseña nueva" autoComplete="new-password"
                                value={form.password} onChange={handleChange} error={errors.password} icon={<Icon name="lock"/>}
                                rightSlot={<ShowPasswordToggle shown={showPassword} onToggle={() => setShowPassword (v => !v)}/>}
                            />
                            <PasswordStrengthMeter password={form.password}/>
                            <FormField id="confirmPassword" name="confirmPassword" type={showPassword ? "text" : "password"} label="Repetir contraseña" placeholder="Repetí tu contraseña nueva" autoComplete="new-password"
                                value={form.confirmPassword} onChange={handleChange} error={errors.confirmPassword} icon={<Icon name="lock"/>}
                            />
                            <SubmitButton loading={sending} loadingText="Guardando...">Guardar contraseña</SubmitButton>
                        </form>
                    </div>
                </>
            )}
        </AuthLayout>
    );
}
