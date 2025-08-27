import { useState, useEffect } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { getAlojamientoByHost, getAlojamientoByTypeAndId, postHabitacion } from "../../api"
import { useSelector } from 'react-redux'

function NewHabitacionForm() {
    const [searchParams] = useSearchParams()
    const hotelParam = searchParams.get('hotel') || ''
    const [formData, setFormdata] = useState({
        tipoHabitacion: null,
        capacidad: null,
        ambientes: null,
        banos: null,
        dormitorios: null,
        camas: null,
        precioPorNoche: null,
        numeroHabitacion: null,
        imagenesNuevas: null,
        hotel: hotelParam
    })

    const [hoteles, setHoteles] = useState([])
    const { user } = useSelector((state) => state.user)
    const navigate = useNavigate()
    
    useEffect(() => {
        async function loadHoteles() {
            try {   
                const data = await getAlojamientoByHost(user.username, user.access_token)
                const alojamientosFilteredByHotel = data.filter(alojamiento => 
                    alojamiento.tipoAlojamiento.toLowerCase().includes('hotel')
                )
                if(alojamientosFilteredByHotel.length > 0) {
                    const hotelesDetail = await Promise.all(
                        alojamientosFilteredByHotel.map(async hotel => {
                            const hotelId = hotel.id
                            return await getAlojamientoByTypeAndId('hotel', hotelId, user.access_token)
                        })
                    )
                    setHoteles(hotelesDetail)
                }
            } catch(err) {
                console.error(err)
            }
        }
        loadHoteles()
    }, [])

    function handleChange(e) {
        const { name, value, type, files } = e.target
        
        if (type === 'file') {
            setFormdata(prevFormData => ({
                ...prevFormData,
                [name]: files
            }))
        } else {
            // Convert numeric fields to numbers
            const numericFields = ['capacidad', 'ambientes', 'banos', 'dormitorios', 'camas', 'precioPorNoche', 'numeroHabitacion']
            const processedValue = numericFields.includes(name) ? (value === '' ? null : Number(value)) : value
            
            setFormdata(prevFormData => ({
                ...prevFormData,
                [name]: processedValue
            }))
        }
    }

    function handleSubmit(e) {
        e.preventDefault()
        const categoria = hoteles
            .filter(hotel => hotel.nombre === formData.hotel)[0]
            .categoria

        const formDataToSend = new FormData()
    
        Object.keys(formData).forEach(key => {
            if (key === 'imagenesNuevas') {
                if (formData[key] && formData[key].length > 0) {
                    Array.from(formData[key]).forEach(file => {
                        formDataToSend.append('imagenesNuevas', file)
                    })
                } else {
                    formDataToSend.append('imagenesNuevas', new Blob([]))
                }
            } else if (formData[key] !== null) {
                formDataToSend.append(key, formData[key])
            }
        })
        
        formDataToSend.append('categoria', categoria)

        async function submitHabitacion() {
            try {
                await postHabitacion(formDataToSend, user.username, user.access_token)
                navigate('../alojamientos/success?type=habitación&method=creada')
            } catch(err) {
                console.error(err)
            }
        }
        submitHabitacion()
    }

    function getHotelesOptions() {
        return hoteles.map((hotel, index) => <option key={index} value={hotel.nombre}>{hotel.nombre}</option>)
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="input-container">
                    <label htmlFor="hotel-input">Hotel</label>
                    <select
                        id="hotel-input"
                        name="hotel"
                        defaultValue={hotelParam}
                        onChange={handleChange}
                        required
                    >
                        <option value="" disabled>Selecciona el hotel al que vas a agregar la habitación</option>
                        {getHotelesOptions()}
                    </select>
                </div>

            <div className="input-container">
                    <label htmlFor="tipoHabitacion-input">Tipo Habitacion</label>
                    <select
                        id="tipoHabitacion-input"
                        name="tipoHabitacion"
                        defaultValue=""
                        onChange={handleChange}
                    >
                        <option value="" disabled>Selecciona el tipo de habitacion</option>
                        <option value="doble">Doble</option>
                        <option value="individual">Individual</option>
                    </select>
                </div>

                <div className="input-container">
                    <label htmlFor="capacidad-input">Capacidad</label>
                    <input 
                        type="number"
                        id="capacidad-input"
                        name="capacidad"
                        placeholder="Ej: Capacidad para 4."
                        value={formData.capacidad || ''}
                        onChange={handleChange}
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="ambientes-input">Ambientes</label>
                    <input 
                        type="number"
                        id="ambientes-input"
                        name="ambientes"
                        placeholder="Ej: 3 Ambientes."
                        value={formData.ambientes || ''}
                        onChange={handleChange}
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="banos-input">Baños</label>
                    <input 
                        type="number"
                        id="banos-input"
                        name="banos"
                        placeholder="Ej: Habitación con 2 baños."
                        value={formData.banos || ''}
                        onChange={handleChange}
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="dormitorios-input">Dormitorios</label>
                    <input 
                        type="number"
                        id="dormitorios-input"
                        name="dormitorios"
                        placeholder="Ej: 1 Dormitorio."
                        value={formData.dormitorios || ''}
                        onChange={handleChange}
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="camas-input">Camas</label>
                    <input 
                        type="number"
                        id="camas-input"
                        name="camas"
                        placeholder="Ej: 2 Camas."
                        value={formData.camas || ''}
                        onChange={handleChange}
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="precioPorNoche-input">Precio por noche</label>
                    <input 
                        type="number"
                        id="precioPorNoche-input"
                        name="precioPorNoche"
                        placeholder="Ingresa el precio que cuesta la noche en la habitacion."
                        value={formData.precioPorNoche || ''}
                        onChange={handleChange}
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="numeroHabitacion-input">Número de Habitación</label>
                    <input 
                        type="number"
                        id="numeroHabitacion-input"
                        name="numeroHabitacion"
                        placeholder="Ingresa el número de la habitación."
                        value={formData.numeroHabitacion || ''}
                        onChange={handleChange}
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="imagenesNuevas-input">Fotos de la habitación</label>
                    <input 
                        type="file"
                        id="imagenesNuevas-input"
                        name="imagenesNuevas"
                        onChange={handleChange}
                        multiple
                        accept="image/*"
                    />
                </div>

                <button>Cargar Habitación al Hotel</button>
        </form>
    )
}

export default NewHabitacionForm