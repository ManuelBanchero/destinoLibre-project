import { useState, useEffect } from 'react'
import { getHabitacionDeHotel } from '../../api'
import { addCarrito } from '../Redux/carritoSlice'
import { useDispatch, useSelector } from 'react-redux'

function ReservationForm({ alojamientoId, typeAlojamiento, numeroHabitacion, nombreAlojamiento, totalDiasReserva, setTotalDiasReserva, totalPrice }) {
    const [formData, setFormdata] = useState({
        checkIn: null,
        checkOut: null,
        cantidad: null,
        titularReserva: null
    })
    const dispatch = useDispatch()
    const {user} = useSelector(state => state.user)
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [error, setError] = useState(null)

    function isBeforeToday() {
        return new Date(formData.checkIn).getTime() - new Date().getTime() < 0
    }

    function calcularDiferenciaDias(fechaInicioStr, fechaFinStr) {
        const fechaInicio = new Date(fechaInicioStr)
        const fechaFin = new Date(fechaFinStr)

        // Calcular la diferencia en milisegundos
        const diferenciaMs = fechaFin - fechaInicio

        // Convertir a días (1 día = 1000 ms * 60 s * 60 min * 24 h)
        const diferenciaDias = Math.ceil(diferenciaMs / (1000 * 60 * 60 * 24))

        return diferenciaDias
    }

    async function handleSubmit(e) {
        e.preventDefault()
        if (isFormFilled) {
            setLoading(true)
            setError(null)
            
            try {
                let id, tipoAlojamiento, nombreReserva, precio;
                
                if (typeAlojamiento === 'hotel') {
                    const habitacion = await getHabitacionDeHotel(nombreAlojamiento, numeroHabitacion, user.access_token)
                    id = habitacion.id
                    tipoAlojamiento = 'habitacion'
                    nombreReserva = `${habitacion.tipoHabitacion} ~ ${nombreAlojamiento}`
                    precio = totalPrice
                } else {
                    id = alojamientoId
                    tipoAlojamiento = 'departamento'
                    nombreReserva = nombreAlojamiento
                    precio = totalPrice
                }
                
                await dispatch(addCarrito({
                    id,
                    tipoAlojamiento,
                    titularReserva: formData.titularReserva,
                    nombreReserva,
                    checkIn: formData.checkIn,
                    checkOut: formData.checkOut,
                    cantidad: formData.cantidad,
                    precio,
                    username: user.username,
                    token: user.access_token
                }))

                setSuccess(true)
                setTimeout(() => setSuccess(false), 3000)
                
                // Resetear el formulario
                setFormdata({
                    checkIn: null,
                    checkOut: null,
                    cantidad: null,
                    titularReserva: null
                })
                
            } catch(err) {
                console.error(err)
                setError(err.message || 'Se produjo un error desconocido')
                setTimeout(() => setError(null), 3000)
            } finally {
                setLoading(false)
            }
        }
    }

    function handleChange(e) {
        const { name, value } = e.target
        setFormdata(prevFormData => ({
            ...prevFormData,
            [name]: value
        }))
    }

    useEffect(() => {
        if (formData.checkIn && formData.checkOut) {
            const totalDias = calcularDiferenciaDias(formData.checkIn, formData.checkOut)
            if (totalDias < 0 || isBeforeToday()) {
                setError('Las fechas no son validas')
            } else setError(null)
            setTotalDiasReserva(totalDias)
        } else return
    }, [formData, setTotalDiasReserva, totalDiasReserva])

    const isFormFilled = (
        formData.checkIn &&
        formData.checkOut &&
        formData.cantidad &&
        formData.titularReserva &&
        totalDiasReserva >= 0 &&
        !isBeforeToday() &&
        (
            typeAlojamiento === 'hotel'
            ? numeroHabitacion
            : true
        )
    )

    return (
        <form
            onSubmit={handleSubmit} 
            method="post"
        >
            <div className="inputs">
                <div className="row">
                    <div className="input-container">
                        <label htmlFor="checkIn-input">Check-in</label>
                        <input 
                            id='checkIn-input'
                            type="date"
                            name="checkIn"
                            value={formData.checkIn || ''}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="input-container">
                        <label htmlFor="checkOut-input">Check-out</label>
                        <input 
                            id='checkOut-input'
                            type="date"
                            name="checkOut"
                            value={formData.checkOut || ''}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="input-container">
                    <label htmlFor="cantidad-input">Huespedes</label>
                    <div className="guest-selector">
                        <button 
                            type="button" 
                            onClick={() => setFormdata({...formData, cantidad: Math.max(1, Number(formData.cantidad || 1) - 1)})}
                            className="guest-button guest-button-minus"
                        >
                            -
                        </button>
                        <span className="guest-count">{formData.cantidad || '1'}</span>
                        <button 
                            type="button" 
                            onClick={() => setFormdata({...formData, cantidad: Number(formData.cantidad || 1) + 1})}
                            className="guest-button guest-button-plus"
                        >
                            +
                        </button>
                    </div>
                </div>
                <div className="input-container">
                    <label htmlFor="titularReserva-input">Nombre titular</label>
                    <input 
                        id='titularReserva-input'
                        type="text"
                        name="titularReserva"
                        placeholder="Nombre titular de la reserva"
                        value={formData.titularReserva || ''}
                        onChange={handleChange}
                    />
                </div>
            </div>

            {error && <p className="error-message">{error}</p>}
            {success && <p className="success-message">¡Agregado al carrito!</p>}
            
            <button disabled={!isFormFilled || loading}>
                {loading ? 'Agregando...' : 'Agregar al carrito'}
            </button>
        </form>
    )
}

export default ReservationForm