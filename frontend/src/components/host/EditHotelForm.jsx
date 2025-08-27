import '../../styles/host/NewAlojamiento.css'
import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { updateHotel } from '../../api'
import { useSelector } from 'react-redux'

function EditHotelForm() {
    const location = useLocation().state
    const [formData, setFormdata] = useState({
        nombre: location.nombre,
        email: location.email,
        telefono: location.telefono,
        pais: location.pais,
        ciudad: location.ciudad,
        direccion: location.direccion,
        descripcion: location.descripcion,
        imagenes: location.imagenes,
        reviews: location.reviews,
        preguntas: location.preguntas,
        categoria: location.categoria
    })

    const { categorias } = useSelector((state) => state.categorias)
    const { user } = useSelector((state) => state.user)
        
    const navigate = useNavigate()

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
                
                await updateHotel(location.nombre, formDataToSend, user.username, user.access_token, location.id)
                navigate('../alojamientos/success?type=hotel&method=actualizado')
            } catch(err) {
                console.error(err)
            }
        }
        submitHotel()
    }

    return (
        <section className="container new-alojamiento">
            <h1>Modifica los datos de tu hotel</h1>
            <form onSubmit={handleSubmit}>
                <div className="input-container">
                    <label htmlFor="nombre-input">Nombre del Hotel</label>
                    <input 
                        type="text"
                        id="nombre-input"
                        name="nombre"
                        placeholder="Ingresa el nombre de tu hotel"
                        value={formData.nombre}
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
                        value={formData.email}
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
                        value={formData.telefono}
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
                        value={formData.pais}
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
                        value={formData.ciudad}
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
                        value={formData.direccion}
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
                        value={formData.descripcion}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="file-input">Fotos del hotel</label>
                    <input 
                        type="file"
                        id="file-input"
                        name="imagenes"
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
                        defaultValue={formData.categoria}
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

                <button>Editar Hotel</button>
            </form>
        </section>
    )
}

export default EditHotelForm