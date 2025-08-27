import { useState, useRef } from "react"
import { postHotel } from "../../api"
import { useNavigate } from "react-router-dom"
import { useSelector } from 'react-redux'

function NewHotelForm() {
    const [formData, setFormdata] = useState({
        nombre: null,
        email: null,
        telefono: null,
        pais: null,
        ciudad: null,
        direccion: null,
        descripcion: null,
        habitacionesParaCrear: [],
        imagenesNuevas: null,
        reviews: null,
        preguntas: null,
        categoria: null
    })
    const [habitacion, setHabitacion] = useState({
        tipoHabitacion: null,
        capacidad: null,
        ambientes: null,
        banos: null,
        dormitorios: null,
        camas: null,
        precioPorNoche: null,
        numeroHabitacion: null,
        imagenesNuevas: null
    })

    const tipoHabitacionInputRef = useRef(null)
    const capacidadInputRef = useRef(null)
    const precioPorNocheInputRef = useRef(null)
    const numeroHabitacionInputRef = useRef(null)
    const fotosHabitacionInputRef = useRef(null)
    const ambientesInputRef = useRef(null)
    const banosInputRef = useRef(null)
    const dormitoriosInputRef = useRef(null)
    const camasInputRef = useRef(null)

    const { user } = useSelector((state) => state.user)
    const { categorias } = useSelector((state) => state.categorias)

    const navigate = useNavigate()

    function handleHabitacionChange(e) {
        const { name, value, type, files } = e.target
        
        if (type === 'file') {
            setHabitacion(prevHabitacion => ({
                ...prevHabitacion,
                [name]: files
            }))
        } else {
            // Convert numeric fields to numbers
            const numericFields = ['capacidad', 'ambientes', 'banos', 'dormitorios', 'camas', 'precioPorNoche', 'numeroHabitacion']
            const processedValue = numericFields.includes(name) ? (value === '' ? null : Number(value)) : value
            
            setHabitacion(prevHabitacion => ({
                ...prevHabitacion,
                [name]: processedValue
            }))
        }
    }

    function addHabitacionToHotel() {
        // Create a copy of the habitacion with proper image handling
        const habitacionToAdd = {
            ...habitacion,
            // Convert FileList to Array for better handling
            imagenesNuevas: habitacion.imagenesNuevas ? Array.from(habitacion.imagenesNuevas) : null
        }
        
        setFormdata(prevFormData => ({
            ...prevFormData,
            habitacionesParaCrear: [...prevFormData.habitacionesParaCrear, habitacionToAdd]
        }))

        // Reset all input refs
        tipoHabitacionInputRef.current.value = ''
        capacidadInputRef.current.value = ''
        precioPorNocheInputRef.current.value = ''
        numeroHabitacionInputRef.current.value = ''
        fotosHabitacionInputRef.current.value = ''
        ambientesInputRef.current.value = ''
        banosInputRef.current.value = ''
        dormitoriosInputRef.current.value = ''
        camasInputRef.current.value = ''
        
        // Reset habitacion state
        setHabitacion({
            tipoHabitacion: null,
            capacidad: null,
            ambientes: null,
            banos: null,
            dormitorios: null,
            camas: null,
            precioPorNoche: null,
            numeroHabitacion: null,
            imagenesNuevas: null
        })
    }

    function handleChange(e) {
        const { name, value, type, files } = e.target
        
        if (type === 'file') {
            setFormdata(prevFormData => ({
                ...prevFormData,
                [name]: files
            }))
        } else {
            // Convert numeric fields to numbers
            const numericFields = ['telefono']
            const processedValue = numericFields.includes(name) ? (value === '' ? null : Number(value)) : value
            
            setFormdata(prevFormData => ({
                ...prevFormData,
                [name]: processedValue
            }))
        }
    }

    function handleSubmit(e) {
        e.preventDefault()
        async function submitHotel() {
            try {
                const formDataToSend = new FormData()
                
                // Handle all fields
                Object.keys(formData).forEach(key => {
                    if (key === 'imagenesNuevas') {
                        if (formData[key] && formData[key].length > 0) {
                            Array.from(formData[key]).forEach(file => {
                                formDataToSend.append('imagenesNuevas', file)
                            })
                        } else {
                            formDataToSend.append('imagenesNuevas', new Blob([]))
                        }
                    } else if (key === 'habitacionesParaCrear') {
                        formData[key].forEach((habitacion, index) => {
                            Object.keys(habitacion).forEach(habitacionKey => {
                                if (habitacionKey === 'imagenesNuevas') {
                                    if (habitacion[habitacionKey] && habitacion[habitacionKey].length > 0) {
                                        // Handle both Array and FileList
                                        const files = Array.isArray(habitacion[habitacionKey]) 
                                            ? habitacion[habitacionKey] 
                                            : Array.from(habitacion[habitacionKey])
                                        
                                        files.forEach(file => {
                                            formDataToSend.append(`habitacionesParaCrear[${index}].imagenesNuevas`, file)
                                        })
                                    }
                                    // Don't append empty blob for room images if no files
                                } else if (habitacion[habitacionKey] !== null) {
                                    formDataToSend.append(`habitacionesParaCrear[${index}].${habitacionKey}`, habitacion[habitacionKey])
                                }
                            })
                        })
                    } else if (formData[key] !== null) {
                        formDataToSend.append(key, formData[key])
                    }
                })
                await postHotel(formDataToSend, user.username, user.access_token)
                navigate('../alojamientos/success?type=hotel&method=creado')
            } catch(err) {
                console.error(err)
            }
        }
        submitHotel()
    }

    const hasHabitaciones = formData.habitacionesParaCrear.length > 0

    return (
        <form onSubmit={handleSubmit} method="post">
            <div className="input-container">
                <label htmlFor="nombre-input">Nombre del Hotel</label>
                <input 
                    type="text"
                    id="nombre-input"
                    name="nombre"
                    placeholder="Ingresa el nombre de tu hotel"
                    value={formData.nombre || ''}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="input-container">
                <label htmlFor="ciudad-input">Email de Contacto</label>
                <input 
                    type="email"
                    id="email-input"
                    name="email"
                    placeholder="Ingresa el email de contacto."
                    value={formData.email || ''}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="input-container">
                <label htmlFor="pais-input">Telefono de contacto</label>
                <input 
                    type="number"
                    id="telefono-input"
                    name="telefono"
                    placeholder="### ### ###"
                    value={formData.telefono || ''}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="input-container">
                <label htmlFor="direccion-input">País</label>
                <input 
                    type="text"
                    id="pais-input"
                    name="pais"
                    placeholder="Ej: Argentina"
                    value={formData.pais || ''}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="input-container">
                <label htmlFor="ciudad-input">Ciudad</label>
                <input 
                    type="text"
                    id="ciudad-input"
                    name="ciudad"
                    placeholder="Ingresa el número del departamento"
                    value={formData.ciudad || ''}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="input-container">
                <label htmlFor="direccion-input">Direccion</label>
                <input 
                    type="text"
                    id="direccion-input"
                    name="direccion"
                    placeholder="Describi las características del departamento"
                    value={formData.direccion || ''}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="input-container">
                <label htmlFor="descripcion-input">Descripcion</label>
                <input 
                    type="text"
                    id="descripcion-input"
                    name="descripcion"
                    placeholder="Agrega una descripción de tu hotel."
                    value={formData.descripcion || ''}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="input-container">
                <label htmlFor="file-input">Fotos del hotel</label>
                <input 
                    type="file"
                    id="file-input"
                    name="imagenesNuevas"
                    onChange={handleChange}
                    multiple
                    accept="image/*"
                />
            </div>

            <div className="input-container">
                <label htmlFor="categoria-input">Categoría</label>
                <select
                    id="categoria-input"
                    name="categoria"
                    defaultValue=""
                    onChange={handleChange}
                    required
                >
                    <option value="" disabled>Selecciona la categoría del hotel</option>
                    {
                        categorias.map((categoria, index) => 
                            <option key={index} value={categoria.nombre}>{categoria.nombre}</option>
                        )
                    }
                </select>
            </div>

            <h2>Agrega las habitaciones de tu Hotel</h2>
            <div className="sub-form">

                <div className="input-container">
                    <label htmlFor="tipoHabitacion-input">Tipo Habitacion</label>
                    <select
                        id="tipoHabitacion-input"
                        name="tipoHabitacion"
                        defaultValue=""
                        onChange={handleHabitacionChange}
                        ref={tipoHabitacionInputRef}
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
                        value={habitacion.capacidad || ''}
                        onChange={handleHabitacionChange}
                        ref={capacidadInputRef}
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="ambientes-input">Ambientes</label>
                    <input 
                        type="number"
                        id="ambientes-input"
                        name="ambientes"
                        placeholder="Ej: 3 Ambientes."
                        value={habitacion.ambientes || ''}
                        onChange={handleHabitacionChange}
                        ref={ambientesInputRef}
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="banos-input">Baños</label>
                    <input 
                        type="number"
                        id="banos-input"
                        name="banos"
                        placeholder="Ej: Habitación con 2 baños."
                        value={habitacion.banos || ''}
                        onChange={handleHabitacionChange}
                        ref={banosInputRef}
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="dormitorios-input">Dormitorios</label>
                    <input 
                        type="number"
                        id="dormitorios-input"
                        name="dormitorios"
                        placeholder="Ej: 1 Dormitorio."
                        value={habitacion.dormitorios || ''}
                        onChange={handleHabitacionChange}
                        ref={dormitoriosInputRef}
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="camas-input">Camas</label>
                    <input 
                        type="number"
                        id="camas-input"
                        name="camas"
                        placeholder="Ej: 2 Camas."
                        value={habitacion.camas || ''}
                        onChange={handleHabitacionChange}
                        ref={camasInputRef}
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="precioPorNoche-input">Precio por noche</label>
                    <input 
                        type="number"
                        id="precioPorNoche-input"
                        name="precioPorNoche"
                        placeholder="Ingresa el precio que cuesta la noche en la habitacion."
                        value={habitacion.precioPorNoche || ''}
                        onChange={handleHabitacionChange}
                        ref={precioPorNocheInputRef}
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="numeroHabitacion-input">Número de Habitación</label>
                    <input 
                        type="number"
                        id="numeroHabitacion-input"
                        name="numeroHabitacion"
                        placeholder="Ingresa el número de la habitación."
                        value={habitacion.numeroHabitacion || ''}
                        onChange={handleHabitacionChange}
                        ref={numeroHabitacionInputRef}
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="imagenesNuevas-input">Fotos de la habitación</label>
                    <input 
                        type="file"
                        id="imagenesNuevas-input"
                        name="imagenesNuevas"
                        onChange={handleHabitacionChange}
                        ref={fotosHabitacionInputRef}
                        multiple
                        accept="image/*"
                    />
                </div>

                <button 
                    className="habitacion-btn"
                    onClick={addHabitacionToHotel}
                    type="button"
                >Cargar Habitación al Hotel</button>
                
            </div>

            {
                hasHabitaciones &&
                    (formData.habitacionesParaCrear.map((habitacion, index) =>
                        <p key={index}>Habitacion {habitacion.tipoHabitacion} ~ {habitacion.numeroHabitacion} <span style={{fontWeight: "bold"}}>creada</span></p>
                    ))
            }

            { !hasHabitaciones && <p className="advice">*No podrás cargar el hotel hasta no crear al menos una habitación.</p>}

            <button
                disabled={!hasHabitaciones}
            >Subir Hotel</button>

        </form>
    )
}

export default NewHotelForm