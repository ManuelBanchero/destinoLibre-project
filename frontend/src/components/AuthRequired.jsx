import { useEffect, useState } from "react"
import { Outlet, Navigate } from "react-router-dom"
import { useDispatch, useSelector } from 'react-redux'
import { verifyUser } from './Redux/userSlice'
import { getCarrito } from './Redux/carritoSlice'
import { getReservas } from './Redux/reservaSlice'
import { getCategorias } from './Redux/categoriaSlice'
import { getUsuarios, getGestores, getAdmins } from './Redux/accountSlice'

function AuthRequired() {
    const [isLoggedIn, setIsLoggedIn] = useState(null)
    const dispatch = useDispatch()
    const { user, loading } = useSelector((state) => state.user)

    useEffect(() => {
        async function checkAuth() {
            if (user && user.access_token && !user.username) {
                try {
                    await dispatch(verifyUser())
                    setIsLoggedIn(true)
                } catch {
                    setIsLoggedIn(false)
                }
            } else if (user && user.username) {
                setIsLoggedIn(true)
            } else {
                setIsLoggedIn(false)
            }
        }
        checkAuth()
    }, [dispatch, user])

    // Obtener el carrito cuando el usuario esté autenticado
    useEffect(() => {
        dispatch(getCategorias({ token: user.access_token }))
        if (isLoggedIn && user && user.role === 'USUARIO' && user.username && user.access_token) {
            dispatch(getCarrito({ username: user.username, access_token: user.access_token }))
            dispatch(getReservas({ username: user.username, access_token: user.access_token }))
        }
        if (isLoggedIn && user && user.role === 'ADMINISTRADOR' && user.username && user.access_token) {
            console.log('Cargando datos de administrador...')
            dispatch(getUsuarios(user.access_token))
            dispatch(getGestores(user.access_token))
            dispatch(getAdmins(user.access_token))
        }
    }, [dispatch, isLoggedIn, user])

    if (isLoggedIn === null || loading) return <h1>Verificando autenticación...</h1>
    if (!isLoggedIn) return <Navigate to="/login" />

    return <Outlet />
}

export default AuthRequired