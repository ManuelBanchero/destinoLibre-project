import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import '../../styles/user/Reservas.css'
import Error from '../../components/Error'
import { getGestorReservas } from '../../api'
import { getHotelOrHabitacionPhoto, getDepartamentoPhoto } from '../../utils'
import { useSelector } from 'react-redux'

function ReservasPage() {
    const [reservas, setReservas] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)
    const { user } = useSelector((state) => state.user)

    useEffect(() => {
        async function loadReservas() {
            try {
                const data = await getGestorReservas(user.username, user.access_token)
                // data es una lista de reservas, cada una tiene habitaciones y departamentos
                setReservas(data)
            } catch(err) {
                setError(err)
            } finally {
                setLoading(false)
            }
        }
        loadReservas()
    }, [])

    if (error) return <Error message={error.message} status={error.status} />
    if (loading) return <h2>Cargando...</h2>

    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        return new Date(dateString).toLocaleDateString("es-AR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        })
    }

    return (
        <main className="reservas-page container">
            <h1>Reservas de clientes</h1>
            
            <div className="reservas-sections">
                {reservas.length > 0 ? (
                    reservas.map(reserva => (
                        <div key={reserva.id} className="reserva-container">
                            <h2 className="reserva-title">Reserva de {reserva.usuario}</h2>
                            {reserva.habitaciones && reserva.habitaciones.length > 0 && (
                                <section className="reserva-section shadow">
                                    <h3>Habitaciones</h3>
                                    <div className="reservas-grid">
                                        {reserva.habitaciones.map(habitacion => (
                                            <div key={habitacion.id} className="reserva-card shadow">
                                                <img 
                                                    src={getHotelOrHabitacionPhoto()} 
                                                    alt={habitacion.titularReserva} 
                                                />
                                                <div className="reserva-info">
                                                    <div className="header">
                                                        <h4>{habitacion.titularReserva || "Habitación"}</h4>
                                                    </div>
                                                    
                                                    <p className="dates">
                                                        Check-in: {formatDate(habitacion.fechaDesde)}
                                                        <br />
                                                        Check-out: {formatDate(habitacion.fechaHasta)}
                                                    </p>
                                                    
                                                    <p>Huéspedes: {habitacion.cantidadPersonas}</p>
                                                    
                                                    <p className="price">Precio total: <span>${habitacion.precio}</span></p>
                                                    
                                                    <div className={`status ${habitacion.estado}`}>
                                                        <span>{habitacion.estado || "Pendiente"}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}
                            {reserva.departamentos && reserva.departamentos.length > 0 && (
                                <section className="reserva-section shadow">
                                    <h3>Departamentos</h3>
                                    <div className="reservas-grid">
                                        {reserva.departamentos.map(departamento => (
                                            <div key={departamento.id} className="reserva-card shadow">
                                                <img 
                                                    src={getDepartamentoPhoto()} 
                                                    alt={departamento.titularReserva} 
                                                />
                                                <div className="reserva-info">
                                                    <div className="header">
                                                        <h4>A nombre de: {departamento.titularReserva || "Departamento"}</h4>
                                                    </div>

                                                    <p className="dates">
                                                        Check-in: {formatDate(departamento.fechaDesde)}
                                                        <br />
                                                        Check-out: {formatDate(departamento.fechaHasta)}
                                                    </p>
                                                    
                                                    <p>Huéspedes: {departamento.cantidadPersonas}</p>
                                                    
                                                    <p className="price">Precio total: <span>${departamento.precio}</span></p>
                                                    
                                                    <div className={`status ${departamento.estado}`}>
                                                        <span>{departamento.estado || "Pendiente"}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}
                        </div>
                    ))
                ) : (
                    <div className="empty-reservas">
                        <h2>No tienes reservas activas</h2>
                        <Link to="/app/alojamientos" className="browse-btn">Explorar alojamientos</Link>
                    </div>
                )}
            </div>
        </main>
    )
}

export default ReservasPage