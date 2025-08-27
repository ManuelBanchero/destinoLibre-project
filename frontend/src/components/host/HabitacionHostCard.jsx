import { Link } from "react-router-dom"
import { useContext, useState } from 'react'
import { deleteHabitacion, getHabitacionesHotel } from '../../api'
import { AlojamientosContext } from './Alojamientos'
import DeleteConfirmationModal from './DeleteConfirmationModal'
import { useSelector } from 'react-redux'

function HabitacionHostCard({ data }) {
    const { setAlojamientos } = useContext(AlojamientosContext)
    const [showModal, setShowModal] = useState(false)
    const { user } = useSelector((state) => state.user)
    
    function handleClick() {
        setShowModal(true)
    }

    function handleDelete() {
        async function callDeleteHabitacion() {
            try {
                await deleteHabitacion(data.hotel, data.numeroHabitacion, user.access_token)
                const alojamientos = await getHabitacionesHotel(user.access_token)
                setAlojamientos(alojamientos)
            } catch(err) {
                console.error(err)
            } finally {
                setShowModal(false)
            }
        }
        callDeleteHabitacion()
    }

    return (
        <>
            <div className="alojamiento-card habitacion shadow">
                <p className="tipo-alojamiento habitacion">Habitación</p>
                <h5>Habitacion {data.tipoHabitacion} ~ {data.numeroHabitacion}</h5>
                <div className="three-cols">
                    <div className="col-one">
                        <p><span>Dormitorios</span>: {data.dormitorios}</p>
                        <p><span>Camas</span>: {data.camas}</p>
                        <p><span>Capacidad</span>: {data.capacidad}</p>
                    </div>

                    <div className="col-two">
                        <p><span>Baños</span>: {data.banos}</p>
                        <p><span>Tipo de Habitacion</span>: {data.tipoHabitacion}</p>
                        <p><span>Precio por noche</span>: {data.precioPorNoche}</p>
                    </div>

                    <div className="col-three">
                        <Link
                            to={`alojamientos/edit/habitacion`}
                            state={data}
                            className="update-btn"
                        >Editar</Link>
                        <button 
                            className="delete-btn"
                            onClick={handleClick}
                        >Eliminar</button>
                    </div>
                </div>
            </div>

            {showModal && (
                <DeleteConfirmationModal 
                    onClose={() => setShowModal(false)} 
                    handleDelete={handleDelete}
                    type="habitación"
                />
            )}
        </>
    )
}

export default HabitacionHostCard