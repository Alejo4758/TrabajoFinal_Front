import { useState, useEffect, useCallback, useRef } from "react";
import { getNotifications, markNotificationAsRead, markAllNotificationsAsRead, markNotificationsAsReadByLink, subscribeToNotifications } from "../services/notificationService";

// El link de la notificación lleva a la página actual: misma ruta y todos sus parámetros con el mismo valor.
// La página puede tener parámetros de más (por ejemplo, /calendario cubre /calendario?fecha=...), pero no de menos:
// /chat no limpia las notificaciones de /chat?conversacion=3
const linkMatchesPage = (link, pathname, search) => {
    const url = new URL (link, window.location.origin);
    if (url.pathname !== pathname) return false;

    const current = new URLSearchParams (search);
    return [...url.searchParams].every (([key, value]) => current.get (key) === value);
};

// currentLocation (opcional): la ubicación de react-router. Al entrar a una página se marcan como leídas las
// notificaciones sin leer que llevan a ella, aunque se haya llegado por otro lado (menú, pestañas, un link)
export const useNotifications = (userId, currentLocation = null) => {
    // Lista y contador van juntos para actualizarlos en un único paso.
    const [state, setState] = useState ({ notifications: [], unreadCount: 0 });
    const [loading, setLoading] = useState (Boolean (userId));
    const [error, setError] = useState (null);

    // El servidor marcó como leídas esas notificaciones; el contador viene calculado por el servidor
    const applyRead = useCallback (({ ids = [], unreadCount }) => {
        setState (previous => ({
            notifications: previous.notifications.map (item => ids.includes (item.id) ? { ...item, isRead: true } : item),
            unreadCount: Number.isInteger (unreadCount) ? unreadCount : previous.unreadCount,
        }));
    }, []);

    const applyResult = useCallback (result => {
        if (result.error) {
            setError (result.error);
        }
        else {
            setState (result.data);
            setError (null);
        }

        setLoading (false);
    }, []);

    useEffect (() => {
        if (!userId) return;

        let cancelled = false;

        getNotifications (userId).then (result => {
            if (!cancelled) applyResult (result);
        });

        return () => {
            cancelled = true;
        };
    }, [userId, applyResult]);

    useEffect (() => {
        if (!userId) return;

        // Una notificación que ya estaba en la lista es una actualización (el chat agrupa los mensajes de una conversación
        // en una sola): se reemplaza y sube al principio. Solo suma al contador si antes estaba leída
        const handleNotification = notification => {
            setState (previous => {
                const known = previous.notifications.find (item => item.id === notification.id);
                const wasUnread = known ? !known.isRead : false;

                return {
                    notifications: [notification, ...previous.notifications.filter (item => item.id !== notification.id)],
                    unreadCount: previous.unreadCount + (notification.isRead ? 0 : 1) - (wasUnread ? 1 : 0),
                };
            });
        };

        // handleRead: el servidor las marcó como leídas (por ejemplo, al abrir el chat)
        return subscribeToNotifications (userId, handleNotification, applyRead);
    }, [userId, applyRead]);

    // Al entrar a una página, se limpian las notificaciones sin leer que llevan a ella.
    // Una vez por navegación (location.key cambia en cada una, aunque se repita la misma URL): las que llegan mientras
    // el usuario ya está en la página quedan sin leer, porque la página puede no mostrarlas hasta recargar
    const pathname = currentLocation?.pathname ?? null;
    const search = currentLocation?.search ?? "";
    const navigationKey = currentLocation?.key ?? null;
    const handledNavigation = useRef (null);

    useEffect (() => {
        if (!userId || !pathname || loading) return;
        if (handledNavigation.current === navigationKey) return;
        handledNavigation.current = navigationKey;

        const links = new Set (
            state.notifications
                .filter (item => !item.isRead && item.link && linkMatchesPage (item.link, pathname, search))
                .map (item => item.link)
        );

        for (const link of links) {
            markNotificationsAsReadByLink (userId, link).then (result => {
                if (!result.error && result.data) applyRead (result.data);
            });
        }
    }, [userId, pathname, search, navigationKey, loading, state.notifications, applyRead]);

    const reload = useCallback (async () => {
        if (!userId) return;

        setLoading (true);
        setError (null);

        applyResult (await getNotifications (userId));
    }, [userId, applyResult]);

    const markAsRead = useCallback (async notificationId => {
        const result = await markNotificationAsRead (notificationId);

        if (result.error) {
            setError (result.error);
            return;
        }

        setState (previous => {
            const target = previous.notifications.find (item => item.id === notificationId);

            if (!target || target.isRead) return previous;

            return {
                notifications: previous.notifications.map (item => item.id === notificationId ? { ...item, isRead: true } : item),
                unreadCount: Math.max (0, previous.unreadCount - 1),
            };
        });
    }, []);

    const markAllAsRead = useCallback (async () => {
        if (!userId) return;

        const result = await markAllNotificationsAsRead (userId);

        if (result.error) {
            setError (result.error);
            return;
        }

        setState (previous => ({
            notifications: previous.notifications.map (item => ({ ...item, isRead: true })),
            unreadCount: 0,
        }));
    }, [userId]);

    return { notifications: state.notifications, unreadCount: state.unreadCount, loading, error, reload, markAsRead, markAllAsRead };
};
