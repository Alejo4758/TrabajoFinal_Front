import { Outlet, useLocation } from "react-router";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

// Páginas que ocupan todo el alto disponible (h-page) y no llevan pie de página: con él aparecería un scroll de más
const ROUTES_WITHOUT_FOOTER = ["/chat"];

// Estructura común de las páginas con sesión: la barra de navegación arriba, la página en el medio y el pie de página abajo.
// Se usa como ruta contenedora dentro de ProtectedRoute, así la barra siempre tiene un usuario y queda montada al pasar de una página a otra
export default function AppLayout () {
    const { pathname } = useLocation ();
    const showFooter = !ROUTES_WITHOUT_FOOTER.some (route => pathname === route || pathname.startsWith (`${route}/`));

    return (
        <div className="flex min-h-dvh flex-col bg-background">
            <Navbar/>
            {/* Un contenedor de bloque (no el Outlet suelto): las páginas con mx-auto perderían su ancho dentro de un flex en columna */}
            <div className="flex-1">
                <Outlet/>
            </div>
            {showFooter && <Footer variant="compact"/>}
        </div>
    );
}
