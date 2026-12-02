// "Olvidé mi contraseña" (páginas públicas, sin sesión) y "Cambiar contraseña" (desde el perfil, con sesión).
// Los errores llegan con code: "invalid_token" (enlace inválido o vencido), "wrong_password" (la actual no coincide),
// "same_password" (la nueva es igual a la actual), "invalid", "rate_limited", "network"...

import { apiRequest } from "./apiRequest";

const resetPath = token => `/auth/reset-password/${encodeURIComponent (token)}`;

// Responde lo mismo exista o no la cuenta: el backend no revela qué correos están registrados
export async function requestPasswordReset (email) {
    const body = await apiRequest ("/auth/forgot-password", { method: "POST", body: { email }, auth: false });
    return body.message;
}

// Revisa que el enlace del correo siga vigente antes de mostrar el formulario
export async function checkResetToken (token) {
    await apiRequest (resetPath (token), { auth: false });
}

export async function resetPassword (token, password) {
    const body = await apiRequest (resetPath (token), { method: "POST", body: { password }, auth: false });
    return body.message;
}

export async function changePassword (currentPassword, newPassword) {
    const body = await apiRequest ("/auth/change-password", { method: "POST", body: { currentPassword, newPassword } });
    return body.message;
}
