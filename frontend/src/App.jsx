import { BrowserRouter, Routes, Route } from 'react-router-dom'

import AuthRequired from './components/AuthRequired'

// LAYOUTS
import UserLayout from './components/user/UserLayout'
import HostLayout from './components/host/HostLayout'

// PAGES

//general
import LandingPage from './pages/LandingPage'
import NotFoundPage from './pages/NotFoundPage'
import LoginPage from './pages/LoginPage'
import SigninPage from './pages/SigninPage'
//host
import LoginHostPage from './pages/host/LoginHostPage'
import RegisterHostPage from './pages/host/RegisterHostPage'
import DashboardPage from './pages/host/DashboardHostPage'
import NewAlojamiento from './pages/host/NewAlojamiento'
import NewDepartamento from './pages/host/NewDepartamento'
import NewHotel from './pages/host/NewHotel'
import NewHabitacion from './pages/host/NewHabitacion'
import SuccessPage from './pages/host/SuccessPage'
import HostAlojamientos from './pages/host/HostAlojamientos'
import EditDepartamentoForm from './components/host/EditDepartamentoForm'
import EditHotelForm from './components/host/EditHotelForm'
import EditHabitacionForm from './components/host/EditHabitacionForm'
// user
import HomePage from './pages/user/HomePage'
import Alojamiento from './pages/user/AlojamientoPage'
import ProfilePage from './pages/user/ProfilePage'
import CartPage from './pages/user/Cart'

import './App.css'
import ReservasPage from './pages/user/ReservasPage'
import ReservasPageHost from './pages/host/ReservasPageHost'
import HistorialReservasPage from './pages/user/HistorialReservasPage'
import ReviewPage from './pages/user/ReviewPage'
import AdminDashboard from './pages/admin/AdminDashboard'
import AccountsList from './pages/admin/AccountsList'
import CategoriasPage from './pages/admin/CategoriasPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<LandingPage />}/>
        <Route path='/signin' element={<SigninPage />} />
        <Route path='/login' element={<LoginPage />}/>

        <Route element={<AuthRequired />}>
          <Route path='/app' element={<UserLayout />}>
            <Route index element={<HomePage />}/>
            <Route path='alojamientos/:id' element={<Alojamiento />}/>
            <Route path='perfil' element={<ProfilePage />}/>
            <Route path='carrito' element={<CartPage />}/>
            <Route path='reservas' element={<ReservasPage />} />
            <Route path='reservas/historial' element={<HistorialReservasPage />} />
            <Route path='review' element={<ReviewPage />} />
            <Route path='admin' element={<AdminDashboard />}>
              <Route path='cuentas' element={<AccountsList />} />
              <Route path='categorias' element={<CategoriasPage />} />
            </Route>

          </Route>
        </Route>

        <Route path='/login-host' element={<LoginHostPage />} />
        <Route path='/signin-host' element={<RegisterHostPage />} />

        <Route element={<AuthRequired />}>
            <Route path='/host' element={<HostLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path='alojamientos' element={<HostAlojamientos />} />
              <Route path='reservas' element={<ReservasPageHost />} />
              <Route path='alojamientos/nuevo' element={<NewAlojamiento />} />
              <Route path='alojamientos/nuevo/departamento' element={<NewDepartamento />} />
              <Route path='alojamientos/nuevo/hotel' element={<NewHotel />} />
              <Route path='alojamientos/nuevo/habitacion' element={<NewHabitacion />} />
              <Route path='alojamientos/edit/departamento' element={<EditDepartamentoForm />} />
              <Route path='alojamientos/edit/hotel' element={<EditHotelForm />} />
              <Route path='alojamientos/edit/habitacion' element={<EditHabitacionForm />} />
              <Route path='alojamientos/success' element={<SuccessPage />} />
              <Route path='profile' element={<ProfilePage />} />
            </Route>
        </Route>

        <Route path='*' element={<NotFoundPage />}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
