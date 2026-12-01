export const DAYS_OF_WEEK = [
    "Domingo",
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado"
];

export const ICONS = {
  search: "M21 21l-4.3-4.3M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z",
  shield: "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-3.5-10 2.5 2.5 4.5-5",
  chat: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z",
  calendar: "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm11-2v4M8 3v4M3 11h18",
  user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m12-14a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  users: "M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m16 0v-2a4 4 0 0 0-3-3.87M14 3.13a4 4 0 0 1 0 7.75M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  check: "m5 12 4 4L19 6",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  plan: "M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 3h6v4H9V3Zm0 11 2 2 4-4",
  chart: "M4 20h16M7 20v-7m5 7V6m5 14v-10",
  edit: "M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Zm9-13 4 4",
  mail: "M4 6h16v12H4V6Zm0 1 8 6 8-6",
  lock: "M6 11V8a6 6 0 0 1 12 0v3M5 11h14v9H5v-9Z",
  clock: "M12 8v4l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9Zm4.3 13a1.94 1.94 0 0 0 3.4 0",
  close: "M6 6l12 12M18 6 6 18",
  home: "m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10Z",
  credentials: "M12 16V4m0 0L8 8m4-4 4 4M5 20h14",
  logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4m7 14 5-5-5-5m5 5H9",
  settings: "M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M1 14h6m2-6h6m2 8h6",
  help: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3m.08 4h.01"
};

export const AT_FEATURES = [
  { icon: "plan", title: "Armá tu plan de trabajo", text: "Estructurá objetivos generales y específicos, áreas de intervención y estrategias de tratamiento" },
  { icon: "chart", title: "Evaluación del tratamiento", text: "Registrá el nivel de evolución de cada objetivo y consultá el progreso con representaciones gráficas" },
  { icon: "edit", title: "Registro del encuentro", text: "Anotá los objetivos trabajados, las actividades realizadas y tus observaciones" }
];

export const USER_FEATURES = [
  { icon: "search", title: "Búsqueda filtrada", text: "A través de la especialidad, zona de trabaj o la disponibilidad horaria, encontrá al profesional que mejor se adapte a tu necesidad" },
  { icon: "shield", title: "Perfiles validados", text: "Todo acompañante es revisado y validado antes de aparecer en los resultados de búsqueda" },
  { icon: "chat", title: "Chat integrado", text: "Si el acompañante acepta tu solicitud, conversan dentro de la plataforma para acordar pautas y coordinar actividades" }
];

export const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/;

// Roles que emite el backend (enum Role). Usar estas constantes evita que un error de tipeo deje una ruta mal protegida
export const ROLES = {
  CLIENT: "CLIENT",
  AT: "AT",
  ADMIN: "ADMIN",
  // Integrante de la red de apoyo (familiar, docente, profesional). Se crea al aceptar una invitación
  SUPPORT: "SUPPORT"
};

export const ROLE_ROUTES = {
  CLIENT: "/searchAT",
  AT: "/dashboardAT",
  ADMIN: "/panelAdmin",
  SUPPORT: "/red"
};

// Enlaces de navegación y roles que pueden verlos. Tienen que coincidir con los roles de cada ruta en App.jsx.
// icon es el nombre del ícono en ICONS que muestra la barra de navegación (Navbar)
export const NAV_LINKS = [
  { to: "/searchAT", label: "Buscar acompañantes", icon: "search", roles: [ROLES.CLIENT] },
  { to: "/pacientes", label: "Personas acompañadas", icon: "users", roles: [ROLES.CLIENT] },
  { to: "/dashboardAT", label: "Mi panel", icon: "home", roles: [ROLES.AT] },
  { to: "/linkRequests", label: "Solicitudes", icon: "users", roles: [ROLES.AT] },
  { to: "/panelAdmin", label: "Administración", icon: "shield", roles: [ROLES.ADMIN] },
  { to: "/red", label: "Mis acompañamientos", icon: "users", roles: [ROLES.SUPPORT] },
  { to: "/calendario", label: "Agenda", icon: "calendar", roles: [ROLES.CLIENT, ROLES.AT] },
  { to: "/chat", label: "Mensajes", icon: "chat", roles: [ROLES.CLIENT, ROLES.AT, ROLES.ADMIN] }
];

// Opciones del menú del usuario (UserMenu) y roles que pueden verlas. Las que todavía no tienen página no llevan "to" y se muestran
// deshabilitadas: cuando exista la página alcanza con agregarle acá su ruta (y la ruta en App.jsx, con los mismos roles)
export const PROFILE_LINKS = [
  { to: "/profile", label: "Mi perfil", icon: "user", roles: [ROLES.CLIENT, ROLES.AT, ROLES.ADMIN] },
  { label: "Configuración", icon: "settings", roles: [ROLES.CLIENT, ROLES.AT, ROLES.ADMIN] },
  { label: "Ayuda", icon: "help", roles: [ROLES.CLIENT, ROLES.AT, ROLES.ADMIN] }
];

// Con este parámetro, "Mi perfil" abre el formulario del perfil profesional del A.T. (?editar=profesional)
export const PROFILE_EDIT_PARAM = { name: "editar", value: "profesional" };

// A dónde lleva el aviso de perfil incompleto del A.T. (el badge sobre su foto en la barra de navegación):
// "Mi perfil" con el formulario del perfil profesional ya abierto
export const PROFILE_ROUTE = `/profile?${PROFILE_EDIT_PARAM.name}=${PROFILE_EDIT_PARAM.value}`;

// Datos del perfil profesional que el registro no pide y que el A.T. tiene que completar después. Las claves son las que
// devuelve el backend en user.missingProfileFields al iniciar sesión
export const PROFILE_FIELD_LABELS = {
  genre: "Género",
  studies: "Estudios",
  localities: "Zonas de trabajo",
  experiences: "Experiencia laboral",
  obrasSociales: "Obras sociales"
};

// Nombre de cada rol para mostrárselo al usuario
export const ROLE_LABELS = {
  CLIENT: "Solicitante",
  AT: "Acompañante terapéutico",
  ADMIN: "Administrador",
  SUPPORT: "Red de apoyo"
};

// Vínculo del titular de la cuenta con la persona acompañada (enum PatientRelationship del backend): "soy su ..."
// SELF es el caso en que la cuenta es de la propia persona que recibe el acompañamiento
export const RELATIONSHIP_LABELS = {
  SELF: "Soy yo",
  PARENT: "Madre / Padre",
  CHILD: "Hijo / Hija",
  SIBLING: "Hermano / Hermana",
  GRANDPARENT: "Abuelo / Abuela",
  PARTNER: "Pareja",
  LEGAL_GUARDIAN: "Tutor / Tutora legal",
  OTHER: "Otro vínculo"
};

// Estado de un acompañamiento (enum TreatmentStatus del backend)
export const TREATMENT_STATUS_LABELS = {
  ACTIVE: "En progreso",
  PAUSED: "En pausa",
  FINISHED: "Finalizado"
};

// Datos de una persona acompañada: los mismos máximos que valida el backend
export const PATIENT_NAME_MAX = 60;

export const PATIENT_DIAGNOSIS_MAX = 200;

export const PATIENT_NOTES_MAX = 1000;

// Foto de perfil: los mismos formatos y tamaño máximo que valida el backend, para avisar antes de subir el archivo
export const AVATAR_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const AVATAR_MAX_MB = 5;

export const DEFAULT_ROUTE = "/";

export const DESCRIPTION_MIN = 20;

export const DESCRIPTION_MAX = 500;

export const MAX_PATIENTS_SHOWN = 5;

export const PILL_TONES = {
  primary: "bg-primary/10 text-primary",
  neutral: "bg-surface-alt text-text-secondary",
  success: "bg-success/10 text-success",
  warning: "bg-amber-100 text-amber-800"
};

export const GROUPS = [
    { id: "family", title: "Familia y referentes" },
    { id: "professional", title: "Equipo profesional" }
];

export const THRESHOLDS = {
  achieved: 75,
  inProgress: 25,
};

export const COLORS = [
  "#2563eb",
  "#0f766e",
  "#d97706",
  "#9333ea",
  "#e11d48",
  "#0284c7",
];

export const PASSWORD_RULES = [
  { id: "length", label: "Al menos 8 caracteres", test: (pwd) => pwd.length >= 8 },
  { id: "upper", label: "Una letra mayúscula (A-Z)", test: (pwd) => /[A-Z]/.test(pwd) },
  { id: "lower", label: "Una letra minúscula (a-z)", test: (pwd) => /[a-z]/.test(pwd) },
  { id: "number", label: "Un número (0-9)", test: (pwd) => /\d/.test(pwd) },
  { id: "special", label: "Un carácter especial (!@#$%...)", test: (pwd) => /[^A-Za-z0-9\s]/.test(pwd) },
  { id: "noSpaces", label: "Sin espacios en blanco", test: (pwd) => !/\s/.test(pwd) },
];

export const isStrongPassword = (password) =>
  PASSWORD_RULES.every((rule) => rule.test(password));