import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../../styles/user/Cart.css'
import Error from '../../components/Error'
import { getHabitacionPhoto, getDepartamentoPhoto } from '../../utils'
import { useSelector, useDispatch } from 'react-redux'
import { removeFromCart, limpiarCarrito } from '../../components/Redux/carritoSlice'
import { createReservaFromCarrito } from '../../components/Redux/reservaSlice'

function CartPage() {
    const [error, setError] = useState(null)
    const [checkoutLoading, setCheckoutLoading] = useState(false)
    const [checkoutSuccess, setCheckoutSuccess] = useState(false)
    const [totalPrice, setTotalPrice] = useState({
        subTotal: 0,
        descuento: 0,
        total: 0
    })
    const [largaEstadia, setLargaEstadia] = useState(false)
    const { user } = useSelector((state) => state.user)
    const { carrito, loading } = useSelector((state) => state.carrito)
    const dispatch = useDispatch()

    const navigate = useNavigate()

    useEffect(() => {
        function calculateTotals() {
            const habitacionesTotal = carrito.habitaciones?.reduce((sum, item) => 
                sum + (item.precio || 0), 0) || 0

            const departamentosTotal = carrito.departamentos?.reduce((sum, item) => 
                sum + (item.precio || 0), 0) || 0

            const subTotal = habitacionesTotal + departamentosTotal
            const descuento = isLargaEstadia ? Math.floor(subTotal * .1) : 0
            const total = subTotal - descuento

            setTotalPrice({
                subTotal,
                descuento,
                total
            })
        }
        calculateTotals()
    }, [carrito])

    useEffect(() => {
        function verificarLargaEstadia() {
            const tieneLargaEstadia = [
                ...(carrito.habitaciones || []),
                ...(carrito.departamentos || [])
            ].some(reserva => isLargaEstadia(reserva.checkIn, reserva.checkOut))

            setLargaEstadia(tieneLargaEstadia)
        }

        verificarLargaEstadia()
    }, [carrito])

    function isLargaEstadia(fechaInicioStr, fechaFinStr) {
        const fechaInicio = new Date(fechaInicioStr)
        const fechaFin = new Date(fechaFinStr)

        // Calcular la diferencia en milisegundos
        const diferenciaMs = fechaFin - fechaInicio

        // Convertir a días (1 día = 1000 ms * 60 s * 60 min * 24 h)
        const diferenciaDias = Math.ceil(diferenciaMs / (1000 * 60 * 60 * 24))

        return diferenciaDias >= 10
    }

    const handleRemoveItem = async (itemId, itemType) => {
        try {

            await dispatch(removeFromCart({ 
                itemId, 
                itemType, 
                username: user.username, 
                token: user.access_token 
            }))
        } catch (err) {
            setError(err)
        }
    }

    const handleCheckout = async () => {
        try {
            setCheckoutLoading(true)
            await dispatch(createReservaFromCarrito({ username: user.username, token: user.access_token }))
            setCheckoutSuccess(true)
            dispatch(limpiarCarrito())
            setTimeout(() => {
                navigate('/app/reservas')
            }, 1500)
        } catch (err) {
            setError(err)
        } finally {
            setCheckoutLoading(false)
        }
    }

    const formatDate = (dateString) => {
        if (!dateString) return "N/A"
        return new Date(dateString).toLocaleDateString("es-AR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    })
    }

    if (error) return <Error message={error.message} status={error.status} />
    if (loading) return <h2>Cargando...</h2>

    return (
        <main className="cart-page container">
            <h1>Mi Carrito</h1>

            <div className="cart-sections">
                {carrito.habitaciones?.length > 0 && (
                    <section className="cart-section shadow">
                        <h2>Habitaciones</h2>
                        <div className="cart-grid">
                            {carrito.habitaciones.map(reserva => (
                                <div key={reserva.id} className="cart-card shadow">
                                    <img 
                                        src={getHabitacionPhoto()} 
                                        alt={reserva.nombreReserva || "Habitación"} 
                                    />
                                    <div className="cart-info">
                                        <h3>{reserva.nombreReserva || "Habitación"}</h3>
                                        <p className="dates">
                                            Check-in: {formatDate(reserva.checkIn)}
                                            <br />
                                            Check-out: {formatDate(reserva.checkOut)}
                                        </p>
                                        <p>Huéspedes: {reserva.cantidad}</p>
                                        <p className="price">Precio total: <span>${reserva.precio}</span></p>
                                        <button 
                                            className='btn-delete'
                                            onClick={() => handleRemoveItem(reserva.id, "habitacion")}
                                        >
                                            Eliminar habitación del carrito
                                        </button>
                                        <Link 
                                            to={`/app/alojamientos/${reserva.hotelId}?type=hotel`}
                                            className='btn-details'
                                        >Ver detalles del hotel</Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {carrito.departamentos?.length > 0 && (
                    <section className="cart-section shadow">
                        <h2>Departamentos</h2>
                        <div className="cart-grid">
                            {carrito.departamentos.map(reserva => (
                                <div key={reserva.id} className="cart-card shadow">
                                    <img 
                                        src={getDepartamentoPhoto()} 
                                        alt={reserva.nombreReserva || reserva.departamentoNombre || "Departamento"} 
                                    />
                                    <div className="cart-info">
                                        <h3>{reserva.nombreReserva || reserva.departamentoNombre || "Departamento"}</h3>
                                        <p className="dates">
                                            Check-in: {formatDate(reserva.checkIn)}
                                            <br />
                                            Check-out: {formatDate(reserva.checkOut)}
                                        </p>
                                        <p>Huéspedes: {reserva.cantidad}</p>
                                        <p className="price">Precio total: <span>${reserva.precio}</span></p>
                                        <button 
                                            className='btn-delete'
                                            onClick={() => handleRemoveItem(reserva.id, "departamento")}
                                        >
                                            Eliminar departamento del carrito
                                        </button>
                                        <Link 
                                            to={`/app/alojamientos/${reserva.departamentoId}?type=departamento`}
                                            className='btn-details'
                                        >Ver detalles del departamento</Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {(!carrito.habitaciones || carrito.habitaciones.length === 0) && 
                 (!carrito.departamentos || carrito.departamentos.length === 0) && (
                    <div className="empty-cart">
                        <h2>Tu carrito está vacío</h2>
                        <Link to=".." className="browse-btn">Ver alojamientos</Link>
                    </div>
                )}
            </div>

            {((carrito.habitaciones && carrito.habitaciones.length > 0) || 
              (carrito.departamentos && carrito.departamentos.length > 0)) && (
                <div className="cart-summary shadow">
                    <h3>Resumen</h3>
                    <div className="summary-details">
                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>${totalPrice.subTotal}</span>
                        </div>
                        { largaEstadia && 
                            <div className="summary-row">
                                <span>10% de descuento por larga estadía</span>
                                <span>${totalPrice.descuento}</span>
                            </div> }
                        <div className="summary-row total">
                            <span>Total</span>
                            <span>${totalPrice.total}</span>
                        </div>
                    </div>
                    {checkoutSuccess ? (
                        <div className="success-message">
                            ¡Reserva creada con éxito! Redirigiendo...
                        </div>
                    ) : (
                        <button 
                            className="checkout-btn"
                            onClick={handleCheckout}
                            disabled={checkoutLoading}
                        >
                            {checkoutLoading ? "Procesando..." : "Finalizar Reserva"}
                        </button>
                    )}
                    <p className='warning'>* El pago se realiza en efectivo en mismo día que ingresas</p>
                </div>
            )}
        </main>
    )
}

export default CartPage