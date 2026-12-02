import { useState } from "react";
import FormField from "../FormField/FormField";
import Icon from "../Icon/Icon";
import PasswordStrengthMeter from "../PasswordStrengthMeter/PasswordStrengthMeter";
import { ShowPasswordToggle } from "../AuthLayout/AuthLayout";
import { changePassword } from "../../services/passwordService";
import { isStrongPassword } from "../../utils/constants";

const CARD = "rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8";
const EMPTY_FORM = { currentPassword: "", newPassword: "", confirmPassword: "" };

const validate = ({ currentPassword, newPassword, confirmPassword }) => {
    const errors = {};
    if (!currentPassword) errors.currentPassword = "Ingresá tu contraseña actual";
    if (!newPassword) errors.newPassword = "La contraseña nueva es obligatoria";
    else if (!isStrongPassword (newPassword)) errors.newPassword = "La contraseña no cumple con todos los requisitos de seguridad";
    else if (newPassword === currentPassword) errors.newPassword = "La contraseña nueva tiene que ser distinta de la actual";
    if (!confirmPassword) errors.confirmPassword = "Confirmá tu contraseña nueva";
    else if (newPassword !== confirmPassword) errors.confirmPassword = "Las contraseñas no coinciden";
    return errors;
};

// Sección "Contraseña" del perfil: pide la actual y la nueva (con las mismas reglas de seguridad que el registro)
export default function ChangePasswordSection () {
    const [open, setOpen] = useState (false);
    const [form, setForm] = useState (EMPTY_FORM);
    const [errors, setErrors] = useState ({});
    const [serverError, setServerError] = useState ("");
    const [successMessage, setSuccessMessage] = useState ("");
    const [sending, setSending] = useState (false);
    const [showPasswords, setShowPasswords] = useState (false);

    const close = () => {
        setOpen (false);
        setForm (EMPTY_FORM);
        setErrors ({});
        setServerError ("");
        setShowPasswords (false);
    };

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
            const message = await changePassword (form.currentPassword, form.newPassword);
            close ();
            setSuccessMessage (message || "Tu contraseña se cambió correctamente.");
        } catch (err) {
            if (err.code === "wrong_password") {
                setErrors ({ currentPassword: err.message });
                document.getElementById ("currentPassword")?.focus ();
            }
            else if (err.code === "same_password") setErrors ({ newPassword: err.message });
            else setServerError (err.message || "No pudimos cambiar tu contraseña. Intentá nuevamente.");
        } finally {
            setSending (false);
        }
    };

    const type = showPasswords ? "text" : "password";

    return (
        <section className={CARD} aria-labelledby="password-section-title">
            <div className="flex flex-col gap-4 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 id="password-section-title" className="text-xl font-bold text-text">Contraseña</h2>
                    <p className="m-0 mt-1 text-sm text-text-secondary">Te vamos a enviar un correo de aviso cada vez que la cambies.</p>
                </div>
                {!open && (
                    <button type="button" onClick={() => { setOpen (true); setSuccessMessage (""); }} className="shrink-0 cursor-pointer rounded-xl border border-primary px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary/30">
                        Cambiar contraseña
                    </button>
                )}
            </div>

            {successMessage && (
                <div role="status" className="mt-6 rounded-xl border border-green-200 bg-green-50 p-3 text-center text-sm text-green-700">{successMessage}</div>
            )}

            {open && (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                    {serverError && (
                        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-center text-sm text-red-600">{serverError}</div>
                    )}
                    <FormField id="currentPassword" name="currentPassword" type={type} label="Contraseña actual" placeholder="Ingresá tu contraseña actual" autoComplete="current-password"
                        value={form.currentPassword} onChange={handleChange} error={errors.currentPassword} icon={<Icon name="lock"/>}
                        rightSlot={<ShowPasswordToggle shown={showPasswords} onToggle={() => setShowPasswords (v => !v)}/>}
                    />
                    <div className="grid gap-5 sm:grid-cols-2">
                        <FormField id="newPassword" name="newPassword" type={type} label="Contraseña nueva" placeholder="Ingresá la nueva" autoComplete="new-password"
                            value={form.newPassword} onChange={handleChange} error={errors.newPassword} icon={<Icon name="lock"/>}
                        />
                        <FormField id="confirmPassword" name="confirmPassword" type={type} label="Repetir contraseña nueva" placeholder="Repetí la nueva" autoComplete="new-password"
                            value={form.confirmPassword} onChange={handleChange} error={errors.confirmPassword} icon={<Icon name="lock"/>}
                        />
                    </div>
                    <PasswordStrengthMeter password={form.newPassword}/>
                    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                        <button type="button" onClick={close} disabled={sending} className="cursor-pointer rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-text-secondary transition hover:bg-surface-alt disabled:cursor-not-allowed disabled:opacity-60">
                            Cancelar
                        </button>
                        <button type="submit" disabled={sending} className="cursor-pointer rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-70">
                            {sending ? "Guardando..." : "Guardar contraseña"}
                        </button>
                    </div>
                </form>
            )}
        </section>
    );
}
