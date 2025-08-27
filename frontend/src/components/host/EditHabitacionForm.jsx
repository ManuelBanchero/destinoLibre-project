import '../../styles/host/NewAlojamiento.css'
import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { updateHabitacion } from '../../api'
import { useSelector } from 'react-redux'

function EditHabitacionForm() {
    const location = useLocation().state
    const [formData, setFormdata] = useState({
        tipoHabitacion: location.tipoHabitacion,
        capacidad: location.capacidad,
        ambientes: location.ambientes,
        banos: location.banos,
        dormitorios: location.dormitorios,
        camas: location.camas,
        precioPorNoche: location.precioPorNoche,
        numeroHabitacion: location.numeroHabitacion,
        imagenes: location.imagenes,
        hotel: location.hotel,
        reservas: location.reservas,
        carritos: location.carritos,
        categoria: location.categoria
    })
    const navigate = useNavigate()
    const { user } = useSelector((state) => state.user)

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
        async function submitHabitacion() {
            try {
                const formDataToSend = new FormData()
                
                Object.keys(formData).forEach(key => {
                    if (key === 'imagenes') {
                        if (formData[key] && formData[key].length > 0) {
                            Array.from(formData[key]).forEach(file => {
                                formDataToSend.append('imagenes', file)
                            })
                        } else {
                            formDataToSend.append('imagenes', new Blob([]))
                        }
                    } else if (formData[key] !== null) {
                        formDataToSend.append(key, formData[key])
                    }
                })
                
                // Mostrar el contenido real del FormData
                console.log('formDataToSend contents:');
                for (let [key, value] of formDataToSend.entries()) {
                    console.log(key, value);
                }
                
                await updateHabitacion(formDataToSend, user.username, user.access_token)
                navigate('../alojamientos/success?type=habitacion&method=actualizada')
            } catch(err) {
                console.error(err)
            }
        }
        submitHabitacion()
    }

    return (
        <section className="container new-alojamiento">
            <h1>Modifica los datos de tu Habitación</h1>
            <form onSubmit={handleSubmit}>
                <div className="input-container">
                    <label htmlFor="tipoHabitacion-input">Tipo Habitacion</label>
                    <select
                        id="tipoHabitacion-input"
                        name="tipoHabitacion"
                        defaultValue={formData.tipoHabitacion}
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
                        value={formData.capacidad}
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
                        value={formData.ambientes}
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
                        value={formData.banos}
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
                        value={formData.dormitorios}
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
                        value={formData.camas}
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
                        value={formData.precioPorNoche}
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
                        value={formData.numeroHabitacion}
                        onChange={handleChange}
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="imagen-input">Fotos de la habitación</label>
                    <input 
                        type="file"
                        id="imagen-input"
                        name="imagenes"
                        onChange={handleChange}
                        multiple
                        accept="image/*"
                    />
                </div>

                <button>Modificar Habitación del Hotel {formData.hotel}</button>
            </form>
        </section>
    )
}

export default EditHabitacionForm