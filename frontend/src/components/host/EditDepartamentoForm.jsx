import '../../styles/host/NewAlojamiento.css'
import { useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { updateDepartamento } from '../../api'
import { useSelector } from 'react-redux'

function EditDepartamentoForm() {
    const location = useLocation().state
    const [formData, setFormdata] = useState({
        breveDescripcion: location.breveDescripcion,
        ciudad: location.ciudad,
        pais: location.pais,
        direccion: location.direccion,
        numeroDepartamento: location.numeroDepartamento,
        capacidad: location.capacidad,
        dormitorios: location.dormitorios,
        ambientes: location.ambientes,
        camas: location.camas,
        banos: location.banos,
        descripcion: location.descripcion,
        precioPorNoche: location.precioPorNoche,
        imagenesNuevas: location.imagenesNuevas,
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
            const numericFields = ['numeroDepartamento', 'capacidad', 'dormitorios', 'ambientes', 'camas', 'banos', 'precioPorNoche']
            const processedValue = numericFields.includes(name) ? (value === '' ? null : Number(value)) : value
            
            setFormdata(prevFormData => ({
                ...prevFormData,
                [name]: processedValue
            }))
        }
    }

    function handleSubmit(e) {
        e.preventDefault()
        async function submitDepartamento() {
            try {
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
                
                await updateDepartamento(location.id, formDataToSend, user.username,user.access_token)
                navigate('/host')
            } catch(err) {
                console.error(err)
            }
        }
        submitDepartamento()
    }
    
    return (
        <section className="container new-alojamiento">
            <h1>Modifica los datos de tu departamento</h1>
            <form onSubmit={handleSubmit} method="put">
                <div className="input-container">
                    <label htmlFor="breveDescripcion-input">Titulo de tu Departamento</label>
                    <input 
                        type="text"
                        id="breveDescripcion-input"
                        name="breveDescripcion"
                        placeholder="Ej: Hermoso departamento con vista el mar."
                        value={formData.breveDescripcion}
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
                        placeholder="Ingresa la ciudad donde se encuentra tu departamento"
                        value={formData.ciudad}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="pais-input">País</label>
                    <input 
                        type="text"
                        id="pais-input"
                        name="pais"
                        placeholder="Ingresa el país donde se encuentra tu departamento"
                        value={formData.pais}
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
                        placeholder="Ingresa la direccion donde se encuentra tu departamento"
                        value={formData.direccion}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="numeroDepartamento-input">Número departamento</label>
                    <input 
                        type="text"
                        id="numeroDepartamento-input"
                        name="numeroDepartamento"
                        placeholder="Ingresa el número del departamento"
                        value={formData.numeroDepartamento || ''}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="capacidad-input">Capacidad</label>
                    <input 
                        type="number"
                        id="capacidad-input"
                        name="capacidad"
                        placeholder="Describi las características del departamento"
                        value={formData.capacidad || ''}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="dormitorios-input">Cantidad de Dormitorios</label>
                    <input 
                        type="number"
                        id="dormitorios-input"
                        name="dormitorios"
                        placeholder="Ej: 3 dormitorios."
                        value={formData.dormitorios || ''}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="camas-input">Cantidad de Camas</label>
                    <input 
                        type="number"
                        id="camas-input"
                        name="camas"
                        placeholder="Ej: 4 camas."
                        value={formData.camas || ''}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="ambientes-input">Ambientes</label>
                    <input 
                        type="number"
                        id="ambientes-input"
                        name="ambientes"
                        placeholder="Ej: 3 ambientes."
                        value={formData.ambientes || ''}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="banos-input">Cantidad de Baños</label>
                    <input 
                        type="number"
                        id="banos-input"
                        name="banos"
                        placeholder="Ej: 4 baños."
                        value={formData.banos || ''}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="descripcion-input">Descripción</label>
                    <input 
                        type="text"
                        id="descripcion-input"
                        name="descripcion"
                        placeholder="Describi las características del departamento"
                        value={formData.descripcion}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="precioPorNoche-input">Precio por Noche</label>
                    <input 
                        type="number"
                        id="precioPorNoche-input"
                        name="precioPorNoche"
                        placeholder="Describi las características del departamento"
                        value={formData.precioPorNoche || ''}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-container">
                    <label htmlFor="descripcion-input">Fotos del departamento</label>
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
                        defaultValue={formData.categoria}
                        onChange={handleChange}
                        required
                    >
                        <option value="" disabled>Selecciona la categoría del departamento</option>
                        {
                            categorias.map((categoria, index) => 
                                <option key={index} value={categoria.nombre}>{categoria.nombre}</option>
                            )
                        }
                    </select>
                </div>

                <button>Editar Habitación</button>

            </form>
        </section>
    )
}

export default EditDepartamentoForm