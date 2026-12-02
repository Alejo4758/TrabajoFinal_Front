import { useState } from "react";
import { Link } from "react-router";
import FormField from "../../components/FormField/FormField";
import Icon from "../../components/Icon/Icon";
import AuthLayout, { ResultCard, SubmitButton } from "../../components/AuthLayout/AuthLayout";
import { requestPasswordReset } from "../../services/passwordService";
import { EMAIL_REGEX } from "../../utils/constants";

const validateEmail = email => {
    const clean = email.trim ();
    if (!clean) return "El correo es obligatorio";
    if (clean.length > 254) return "El correo es demasiado largo";
    if (clean.includes ("..")) return "El correo no puede tener puntos consecutivos";
    if (!EMAIL_REGEX.test (clean)) return "Ingresá un correo válido";
    return "";
};

// Pide el enlace para restablecer la contraseña. El backend responde lo mismo exista o no la cuenta,
// así que acá tampoco se dice si el correo está registrado
export default function ForgotPassword () {
    const [email, setEmail] = useState ("");
    const [fieldError, setFieldError] = useState ("");
    const [serverError, setServerError] = useState ("");
    const [sending, setSending] = useState (false);
    const [sentMessage, setSentMessage] = useState ("");

    const handleSubmit = async event => {
        event.preventDefault ();
        const error = validateEmail (email);
        setFieldError (error);
        if (error) {
            document.getElementById ("email")?.focus ();
            return;
        }

        setSending (true);
        setServerError ("");
        try {
            const message = await requestPasswordReset (email.trim ());
            setSentMessage (message || "Si el correo está registrado, te enviamos un enlace para restablecer tu contraseña.");
        } catch (err) {
            setServerError (err.message || "No pudimos enviar el enlace. Intentá nuevamente.");
        } finally {
            setSending (false);
        }
    };

    if (sentMessage) {
        return (
            <AuthLayout>
                <ResultCard title="Revisá tu correo">
                    <p className="m-0 mt-3 text-text-secondary">{sentMessage}</p>
                    <p className="m-0 mt-3 text-sm text-text-muted">El enlace vence en 1 hora y sirve una sola vez.</p>
                    <div className="mt-6 flex flex-col items-center gap-3">
                        <Link to="/login" className="inline-block rounded-xl bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primary-hover">Volver a iniciar sesión</Link>
                        <button type="button" onClick={() => setSentMessage ("")} className="cursor-pointer text-sm font-semibold text-primary hover:underline">
                            ¿No te llegó? Enviar de nuevo
                        </button>
                    </div>
                </ResultCard>
            </AuthLayout>
        );
    }

    return (
        <AuthLayout>
            <div className="mb-8 text-center">
                <h1 className="m-0 text-3xl font-extrabold tracking-tight text-text sm:text-4xl">
                    ¿Olvidaste tu <span className="text-primary">contraseña</span>?
                </h1>
                <p className="m-0 mt-3 text-text-secondary">Ingresá el correo de tu cuenta y te enviamos un enlace para elegir una nueva.</p>
            </div>
            <div className="rounded-3xl border border-border bg-surface p-6 shadow-xl shadow-primary/5 sm:p-8">
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    {serverError && (
                        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-center text-sm text-red-600">{serverError}</div>
                    )}
                    <FormField id="email" name="email" type="email" label="Correo electrónico" placeholder="ejemplo@correo.com" autoComplete="email"
                        value={email}
                        onChange={event => { setEmail (event.target.value); setFieldError (""); setServerError (""); }}
                        onBlur={() => email && setFieldError (validateEmail (email))}
                        error={fieldError}
                        icon={<Icon name="mail"/>}
                    />
                    <SubmitButton loading={sending} loadingText="Enviando...">Enviar enlace</SubmitButton>
                </form>
            </div>
            <p className="m-0 mt-8 text-center text-sm text-text-secondary">
                ¿Te acordaste? <Link to="/login" className="font-semibold text-primary hover:underline">Iniciá sesión</Link>
            </p>
        </AuthLayout>
    );
}
