import { Link } from 'react-router-dom'
import { useEffect, useState, useContext } from 'react'
import { getHabitacionesHotel, deleteHotel, getAlojamientos } from '../../api'
import HabitacionHostCard from './HabitacionHostCard'
import { AlojamientosContext } from './Alojamientos'
import DeleteConfirmationModal from './DeleteConfirmationModal'
import { useSelector } from 'react-redux'

function HotelHostCard({ data }) {
    const [habitaciones, setHabitaciones] = useState([])
    const { setAlojamientos } = useContext(AlojamientosContext)
    const [showModal, setShowModal] = useState(false)
    const { user } = useSelector((state) => state.user)

    useEffect(() => {
        async function loadHabitaciones() {
            const habitacionesData = await getHabitacionesHotel(data.nombre, user.access_token)
            setHabitaciones(habitacionesData)
        }
        loadHabitaciones()
    }, [])

    const habitacionCardElements = habitaciones.map(habitacion => 
        <HabitacionHostCard data={habitacion}/>
    )

    function handleClick() {
        setShowModal(true)
    }

    function handleDelete() {
        async function callDeleteHotel() {
            try {
                await deleteHotel(data.nombre, user.access_token)
                const alojamientos = await getAlojamientos(user.access_token)
                setAlojamientos(alojamientos)
            } catch(err) {
                console.error(err)
            } finally {
                setShowModal(false)
            }
        }
        callDeleteHotel()
    }

    return (
        <>
            <div className="alojamiento-card shadow">
                <p className="tipo-alojamiento hotel">Hotel</p>
                <h4>{data.nombre}</h4>
                <div className="three-cols">
                    <div className="col-one">
                        <p><span>País</span>: {data.pais}</p>
                        <p><span>Tipo</span>: {data.categoria}</p>
                    </div>

                    <div className="col-two">
                        <p><span>Ciudad</span>: {data.ciudad}</p>
                        <p><span>Dirección</span>: {data.direccion}</p>
                    </div>

                    <div className="col-three">
                        <Link
                            to={`alojamientos/edit/hotel`}
                            state={data}
                            className='update-btn'
                        >Editar</Link>
                        <button 
                            className='delete-btn'
                            onClick={handleClick}
                        >Eliminar</button>
                    </div>
                </div>

                <span className='line'></span>

                <Link
                    to={`alojamientos/nuevo/habitacion?hotel=${data.nombre}`}
                    className='add-habitacion-btn'
                >Agregar habitación</Link>
                <div className="habitaciones">
                    {habitacionCardElements}
                </div>
            </div>

            {showModal && (
                <DeleteConfirmationModal 
                    onClose={() => setShowModal(false)} 
                    handleDelete={handleDelete}
                    type="hotel"
                />
            )}
        </>
    )
}

export default HotelHostCard