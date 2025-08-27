import { Link } from 'react-router-dom'
import '../../styles/user/Reservas.css'
import Error from '../../components/Error'
import { getHotelOrHabitacionPhoto, getDepartamentoPhoto } from '../../utils'
import { useSelector } from 'react-redux'

function HistorialReservasPage() {
    const { reservas, loading, error } = useSelector((state) => state.reserva)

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

    // Función para filtrar reservas finalizadas
    const filtrarReservasFinalizadas = () => {
        if (!reservas || !Array.isArray(reservas)) return []
        
        return reservas.map(reserva => ({
            ...reserva,
            habitaciones: reserva.habitaciones ? reserva.habitaciones.filter(h => h.estado === 'finalizado') : [],
            departamentos: reserva.departamentos ? reserva.departamentos.filter(d => d.estado === 'finalizado') : []
        })).filter(reserva => 
            reserva.habitaciones.length > 0 || reserva.departamentos.length > 0
        )
    }

    // Función para verificar si hay reservas finalizadas
    const hasReservasFinalizadas = () => {
        const reservasFinalizadas = filtrarReservasFinalizadas()
        return reservasFinalizadas.length > 0
    }

    return (
        <main className="reservas-page container">
            <div className="page-header">
                <h1>Historial de Reservas</h1>
                <Link to="/app" className="btn-home">
                    Volver al Inicio
                </Link>
            </div>
            
            <div className="reservas-sections">
                {hasReservasFinalizadas() ? (
                    filtrarReservasFinalizadas().map((reserva, index) => (
                        <div key={index} className="reserva-container">
                            <div className="reserva-header">
                                <h2>Reserva #{index + 1}</h2>
                                <span className="reserva-date">
                                    {formatDate(reserva.fechaCreacion || new Date().toISOString())}
                                </span>
                            </div>

                            {/* Habitaciones finalizadas de esta reserva */}
                            {reserva.habitaciones && reserva.habitaciones.length > 0 && (
                                <section className="reserva-section shadow">
                                    <h3>Habitaciones</h3>
                                    <div className="reservas-grid">
                                        {reserva.habitaciones.map(habitacion => (
                                            <div key={habitacion.id} className="reserva-card shadow">
                                                <img 
                                                    src={getHotelOrHabitacionPhoto()} 
                                                    alt={habitacion.nombreReserva || habitacion.habitacionNombre} 
                                                />
                                                <div className="reserva-info">
                                                    <div className="header">
                                                        <h4>{habitacion.nombreReserva || habitacion.habitacionNombre || "Habitación"}</h4>
                                                    </div>
                                                    
                                                    <p className="dates">
                                                        Check-in: {formatDate(habitacion.fechaDesde)}
                                                        <br />
                                                        Check-out: {formatDate(habitacion.fechaHasta)}
                                                    </p>
                                                    
                                                    <p>Huéspedes: {habitacion.cantidadPersonas}</p>
                                                    
                                                    <p className="price">Precio: <span>${habitacion.precio}</span></p>
                                                    
                                                    <div className={`status ${habitacion.estado}`}>
                                                        <span>{habitacion.estado || "Finalizada"}</span>
                                                    </div>

                                                    <div className="historial-actions">
                                                        <small className="completion-date">
                                                            Completada el: {formatDate(habitacion.fechaFinalizacion || habitacion.fechaHasta)}
                                                        </small>
                                                        <Link 
                                                            to={`/app/review?alojamientoId=${habitacion.hotelId}&alojamientoName=${encodeURIComponent(habitacion.nombreReserva || habitacion.habitacionNombre || 'Habitación')}`}
                                                            className="btn-review"
                                                        >
                                                            Dejanos tu reseña
                                                        </Link>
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
                                                    alt={departamento.nombreReserva || departamento.departamentoNombre} 
                                                />
                                                <div className="reserva-info">
                                                    <div className="header">
                                                        <h4>{departamento.nombreReserva || departamento.departamentoNombre || "Departamento"}</h4>
                                                    </div>
                                                    
                                                    <p className="dates">
                                                        Check-in: {formatDate(departamento.fechaDesde)}
                                                        <br />
                                                        Check-out: {formatDate(departamento.fechaHasta)}
                                                    </p>
                                                    
                                                    <p>Huéspedes: {departamento.cantidadPersonas}</p>
                                                    
                                                    <p className="price">Precio: <span>${departamento.precio}</span></p>
                                                    
                                                    <div className={`status ${departamento.estado}`}>
                                                        <span>{departamento.estado || "Finalizada"}</span>
                                                    </div>

                                                    {/* Botón para calificar o comentar */}
                                                    <div className="historial-actions">
                                                        <small className="completion-date">
                                                            Completada el: {formatDate(departamento.fechaFinalizacion || departamento.fechaHasta)}
                                                        </small>
                                                        <Link 
                                                            to={`/app/review?alojamientoId=${departamento.departamentoId}&alojamientoName=${encodeURIComponent(departamento.nombreReserva || departamento.departamentoNombre || 'Departamento')}`}
                                                            className="btn-review"
                                                        >
                                                            Escribir Reseña
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {/* Separador entre reservas */}
                            {index < filtrarReservasFinalizadas().length - 1 && <hr className="reserva-separator" />}
                        </div>
                    ))
                ) : (
                    <div className="empty-reservas">
                        <h2>No tienes reservas finalizadas</h2>
                        <Link to="/app/reservas" className="browse-btn">Ver reservas activas</Link>
                    </div>
                )}
            </div>
        </main>
    )
}

export default HistorialReservasPage
