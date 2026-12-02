import { BrowserRouter, Route, Routes } from 'react-router';
import AuthProvider from './context/AuthProvider';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import GuestRoute from './components/GuestRoute/GuestRoute';
import AppLayout from './components/AppLayout/AppLayout';
import Home from './Pages/Home/Home';
import Login from './Pages/Login/Login';
import RegisterAT from './Pages/RegisterAT/RegisterAT';
import RegisterClient from './Pages/RegisterClient/RegisterClient';
import ATSearch from './Pages/ATSearch/ATSearch';
import ATProfile from './Pages/ATProfile/ATProfile';
import ChatPage from './Pages/chatPage/chatPage';
import User from './Pages/User/User';
import PanelAdmin from './Pages/PanelAdmin/PanelAdmin';
import Dashboard from './Pages/AT/Dashboard/Dashboard';
import LinkRequests from './Pages/AT/LinkRequests/LinkRequests';
import Calendar from './Pages/Calendar/Calendar';
import Unauthorized from './Pages/Unauthorized/Unauthorized';
import NotFound from './Pages/404/404';
import { ROLES } from './utils/constants';
import PatientDetail from "./pages/AT/PatientDetail/PatientDetail";
import Patients from "./Pages/Patients/Patients";
import InviteAccept from './pages/IniviteAccept/InviteAccept';
import BoardPreview from './pages/AT/BoardPreview/BoardPreview';
import NetworkHome from './pages/Network/NetworkHome';
import NetworkBoard from './pages/Network/NetworkBoard';
import ForgotPassword from './Pages/ForgotPassword/ForgotPassword';
import ResetPassword from './Pages/ResetPassword/ResetPassword';

export default function App () {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Públicas */}
          <Route path='/' element={<Home/>}/>
          <Route path='/unauthorized' element={<Unauthorized/>}/>
          <Route path='/invitacion/:token' element={<InviteAccept/>}/>
          {/* Enlace del correo de "olvidé mi contraseña". Pública como la invitación: el enlace puede abrirse con otra sesión iniciada */}
          <Route path='/restablecer-contrasena/:token' element={<ResetPassword/>}/>

          {/* Solo visitantes: con sesión iniciada redirigen al inicio del rol */}
          <Route element={<GuestRoute/>}>
            <Route path='/login' element={<Login/>}/>
            <Route path='/registerAT' element={<RegisterAT/>}/>
            <Route path='/registerClient' element={<RegisterClient/>}/>
            <Route path='/olvide-contrasena' element={<ForgotPassword/>}/>
          </Route>

          {/* Cualquier usuario con sesión. Todas estas páginas comparten la barra de navegación (AppLayout) */}
          <Route element={<ProtectedRoute/>}>
            <Route element={<AppLayout/>}>
              <Route path='/chat' element={<ChatPage/>}/>
              <Route path='/searchAT' element={<ATSearch/>}/>
              <Route path='/profileAT/at/:id' element={<ATProfile/>}/>
              <Route path='/profile' element={<User/>}/>

              {/* Agenda: cada rol ve su propia vista */}
              <Route element={<ProtectedRoute allowedRoles={[ROLES.AT, ROLES.CLIENT, ROLES.ADMIN]}/>}>
                <Route path='/calendario' element={<Calendar/>}/>
              </Route>

              {/* Solo CLIENT: las personas a su cargo que reciben el acompañamiento */}
              <Route element={<ProtectedRoute allowedRoles={[ROLES.CLIENT]}/>}>
                <Route path='/pacientes' element={<Patients/>}/>
              </Route>

              {/* Solo AT */}
              <Route element={<ProtectedRoute allowedRoles={[ROLES.AT]}/>}>
                <Route path='/dashboardAT' element={<Dashboard/>}/>
                <Route path='/linkRequests' element={<LinkRequests/>}/>
                <Route path='/patient/:id' element={<PatientDetail/>}/>
                {/* Vista previa del tablero tal como lo ve un integrante de la red */}
                <Route path='/patient/:id/red/:memberId' element={<BoardPreview/>}/>
              </Route>

              {/* Solo SUPPORT: integrantes de la red de apoyo */}
              <Route element={<ProtectedRoute allowedRoles={[ROLES.SUPPORT]}/>}>
                <Route path='/red' element={<NetworkHome/>}/>
                <Route path='/red/:patientId' element={<NetworkBoard/>}/>
              </Route>

              {/* Solo ADMIN */}
              <Route element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]}/>}>
                <Route path='/panelAdmin' element={<PanelAdmin/>}/>
              </Route>
            </Route>
          </Route>

          {/* Cualquier otra dirección muestra el 404 en vez de una pantalla en blanco */}
          <Route path='*' element={<NotFound/>}/>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
