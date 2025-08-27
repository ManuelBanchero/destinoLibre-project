import { useState, useEffect } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { getAlojamientoByTypeAndId, getHost, getImagenesByAlojamiento, getImagenesByHabitacion } from "../../api";
import ReservationForm from "../../components/user/ReservationForm";
import { FaStar as StarIcon } from "react-icons/fa";
import Avatar from "../../components/Avatar";
import { useSelector, useDispatch } from 'react-redux'
import { getReviewsByAlojamientoId, getAverageRatingByAlojamientoId } from "../../components/Redux/reviewSlice";

import '../../styles/user/Alojamiento.css'

function Alojamiento() {
    const [alojamiento, setAlojamiento] = useState({})
    const [habitacionReserva, setHabitacionReserva] = useState({})
    const [imagenesHotel, setImagenesHotel] = useState([])
    const [imagenesHabitaciones, setImagenesHabitaciones] = useState({}) // Nuevo estado para imágenes de habitaciones
    const [host, setHost] = useState({})
    const [totalDiasReserva, setTotalDiasReserva] = useState(0)
    const [totalPrice, setTotalPrice] = useState(alojamiento.precio || habitacionReserva.precioPorNoche || 0)
    const params = useParams()
    const [searchParams] = useSearchParams()
    const typeAlojamiento = searchParams.get('type')
    const { user } = useSelector((state) => state.user)
    const dispatch = useDispatch()
    const { alojamientoReviews, averageRating, loading: reviewsLoading } = useSelector((state) => state.reviews)

    useEffect(() => {
        async function loadData() {
            try {
                const alojamientoData = await getAlojamientoByTypeAndId(typeAlojamiento, params.id, user.access_token)
                setAlojamiento(alojamientoData)

                const imagenes = await getImagenesByAlojamiento(alojamientoData.id, user.access_token)
                const imagenesBlob = imagenes.map(img => {
                    // Convertir base64 a blob
                    const byteCharacters = atob(img.imagen)
                    const byteNumbers = new Array(byteCharacters.length)
                    for (let i = 0; i < byteCharacters.length; i++) {
                        byteNumbers[i] = byteCharacters.charCodeAt(i)
                    }
                    const byteArray = new Uint8Array(byteNumbers)
                    const blob = new Blob([byteArray], { type: 'image/jpeg' })
                    return URL.createObjectURL(blob)
                })
                
                if (typeAlojamiento === 'hotel' && Array.isArray(alojamientoData.habitaciones)) {
                    const imagenesHabitacionesMap = {}
                    const imagenesHabitaciones = await Promise.all(
                        alojamientoData.habitaciones.map(async (habitacion) => {
                            try {
                                const imagenesHabitacion = await getImagenesByHabitacion(habitacion.id, user.access_token)
                                if (Array.isArray(imagenesHabitacion) && imagenesHabitacion.length > 0) {
                                    const imagenesConvertidas = imagenesHabitacion.map(img => {
                                        const byteCharacters = atob(img.imagen)
                                        const byteNumbers = new Array(byteCharacters.length)
                                        for (let i = 0; i < byteCharacters.length; i++) {
                                            byteNumbers[i] = byteCharacters.charCodeAt(i)
                                        }
                                        const byteArray = new Uint8Array(byteNumbers)
                                        const blob = new Blob([byteArray], { type: 'image/jpeg' })
                                        return URL.createObjectURL(blob)
                                    })
                                    
                                    imagenesHabitacionesMap[habitacion.id] = imagenesConvertidas
                                    
                                    return imagenesConvertidas[0]
                                }
                                return null
                            } catch (err) {
                                console.error(`Error cargando imagen de habitación ${habitacion.id}:`, err)
                                return null
                            }
                        })
                    )
                    
                    // Guardar el mapa de imágenes de habitaciones
                    setImagenesHabitaciones(imagenesHabitacionesMap)
                    
                    const imagenesHabitacionesValidas = imagenesHabitaciones.filter(img => img !== null)
                    setImagenesHotel([...imagenesBlob, ...imagenesHabitacionesValidas])
                } else {
                    setImagenesHotel(imagenesBlob)
                }

                // Cargar reseñas del alojamiento
                const alojamientoId = alojamientoData.id
                dispatch(getReviewsByAlojamientoId({alojamientoId, access_token: user.access_token}))
                dispatch(getAverageRatingByAlojamientoId({alojamientoId, access_token: user.access_token}))
            } catch(err) {
                console.error(err)
            }
        }
        loadData()
    }, [params.id, typeAlojamiento, user.access_token, dispatch])

    useEffect(() => {
        if (!alojamiento?.username) return
        async function loadData() {
            try {
                const hostData = await getHost(alojamiento.username, user.access_token)
                setHost(hostData)
            } catch(err) {
                console.error(err)
            }
        }
        loadData()
    }, [alojamiento, user.access_token])

    useEffect(() => {
        const precio = alojamiento.precioPorNoche || habitacionReserva.precioPorNoche || null
        if (precio && totalDiasReserva >= 0) {
            setTotalPrice(precio * totalDiasReserva)
        } else setTotalPrice(0)
    }, [totalDiasReserva, habitacionReserva, alojamiento.precioPorNoche])

    function getAmenities() {
        if (typeAlojamiento === 'departamento') return (
            <p>
                {alojamiento.placeFor} huéspedes 
                - {alojamiento.rooms} {alojamiento.rooms > 1 ? 'dormitorios' : 'dormitorio'} {' '}
                - {alojamiento.beds} {alojamiento.beds > 1 ? 'camas' : 'cama'} {' '}
                - {alojamiento.bathrooms} {alojamiento.bathrooms > 1 ? 'baños' : 'baño'}
            </p>
        )
        return <p></p>
    }

    function handleSelectClick(habitacion) {
        setHabitacionReserva(habitacion)
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    }

    const renderStars = (rating) => {
        const stars = []
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <StarIcon 
                    key={i} 
                    className={`review-star ${i <= rating ? 'filled' : ''}`}
                />
            )
        }
        return stars
    }

    return (
        <section className="container alojamiento">
            <h2>{alojamiento.nombre || alojamiento.breveDescripcion}</h2>
            <div className="images-container">
                {imagenesHotel.map((imagen, i) => (
                    <div key={i} className={`img-container img-container-${i+1}`}>
                        <img src={imagen} alt={`${alojamiento.nombre || alojamiento.breveDescripcion} imagen ${i+1}`} className={`img-${i+1}`}/>
                    </div>
                ))}
            </div>
            <h3>Alojamiento en {alojamiento.ciudad}, {alojamiento.pais}</h3>
            <div className="two-columns">
                <div className="first-col">
                    {getAmenities()}
                    <p>{alojamiento.descripcion}</p>

                    <div className="host-card shadow">
                            <div className="host-profile">
                                <Avatar />
                            </div>
                            <div className="second-col">
                                <p>{host.nombre}</p>
                                <p>{host.hostSince || '8'} meses como Host</p>
                            </div>
                            <Link to={`../?host=${alojamiento.username}`}>Todos sus alojamientos</Link>
                    </div>
                    {
                        typeAlojamiento === 'hotel' && (
                            <>
                                <h4>Habitaciones del hotel</h4>
                                <div className="habitaciones-hotel">
                                    {Array.isArray(alojamiento.habitaciones) && alojamiento.habitaciones.map(habitacion => 
                                        <div key={habitacion.id} className="habitacion-card shadow">
                                            <div className="img-container">
                                                <span>{habitacion.tipoHabitacion}</span>
                                                {imagenesHabitaciones[habitacion.id] && imagenesHabitaciones[habitacion.id].length > 0 ? (
                                                    <img src={imagenesHabitaciones[habitacion.id][0]} alt={`Habitación ${habitacion.tipoHabitacion}`} />
                                                ) : (
                                                    <div className="no-image">Sin imagen</div>
                                                )}
                                            </div>

                                            <div className="habitacion-info">
                                                <div className="first-col">
                                                    <p>{habitacion.ambientes} ambientes</p>
                                                    <p>{habitacion.banos} baños</p>
                                                </div>
                                                <div className="second-col">
                                                    <p>{habitacion.camas} camas</p>
                                                    <p>Capacidad para {habitacion.capacidad}</p>
                                                </div>
                                            </div>

                                            <p className="price">${habitacion.precioPorNoche} <span>por noche</span></p>
                                            <button
                                                onClick={() => handleSelectClick(habitacion)}
                                            >Seleccionar</button>
                                        </div>
                                    )}
                                </div>
                            </>
                        )
                    }
                </div>

                <div className="second-col">
                    <div className="reservation-card shadow">
                        <div className="row">
                            <p className="price">
                                {
                                    alojamiento.precioPorNoche && `$${alojamiento.precioPorNoche} ` ||
                                    habitacionReserva.precioPorNoche && `$${habitacionReserva.precioPorNoche} ` ||
                                    'Selecciona una habitacion para obtener el precio '
                                } <span>por noche</span>
                            </p>
                            <span className="rate">
                                <StarIcon className="icon"/>
                                {averageRating}
                            </span>
                        </div>
                        
                        <ReservationForm 
                            alojamientoId={alojamiento.id}
                            numeroHabitacion={habitacionReserva?.numeroHabitacion}
                            typeAlojamiento={typeAlojamiento}
                            nombreAlojamiento={typeAlojamiento === 'hotel' 
                                ? alojamiento.nombre
                                : alojamiento.breveDescripcion
                            }
                            totalDiasReserva={totalDiasReserva}
                            setTotalDiasReserva={setTotalDiasReserva}
                            totalPrice={totalPrice}
                        />

                        <div className="row price">
                            <p>Total:</p>
                            <p className="total-price">${totalPrice}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Separador y sección de reseñas */}
            <div className="section-separator"></div>
            
            <div className="reviews-section">
                <div className="reviews-header">
                    <h3>Reseñas de huéspedes</h3>
                    {averageRating > 0 && (
                        <div className="average-rating">
                            <div className="stars-display">
                                {renderStars(Math.round(averageRating))}
                            </div>
                            <span className="rating-number">{averageRating.toFixed(1)}</span>
                            <span className="reviews-count">({alojamientoReviews.length} reseñas)</span>
                        </div>
                    )}
                </div>

                {reviewsLoading ? (
                    <div className="loading">Cargando reseñas...</div>
                ) : alojamientoReviews.length > 0 ? (
                    <div className="reviews-grid">
                        {alojamientoReviews.map((review) => (
                            <div key={review.id} className="review-card shadow">
                                <div className="review-header">
                                    <div className="reviewer-info">
                                        <Avatar />
                                        <div className="reviewer-details">
                                            <h4>{review.username}</h4>
                                            <span className="review-date">{formatDate(review.fechaCreacion)}</span>
                                        </div>
                                    </div>
                                    <div className="review-rating">
                                        {renderStars(review.rating)}
                                    </div>
                                </div>
                                <div className="review-content">
                                    <p>{review.comment}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="no-reviews">
                        <p>Aún no hay reseñas para este alojamiento.</p>
                        <p>¡Sé el primero en compartir tu experiencia!</p>
                    </div>
                )}
            </div>
        </section>
    )
}

export default Alojamiento