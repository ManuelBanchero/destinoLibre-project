import '../../styles/host/NewAlojamiento.css'
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getAlojamientoByHost } from '../../api'
import { useSelector } from 'react-redux'

function NewAlojamiento() {
    const [hoteles, setHoteles] = useState([])
    const { user } = useSelector((state) => state.user)

    useEffect(() => {
        async function loadHoteles() {
            try {   
                const data = await getAlojamientoByHost(user.username, user.access_token)
                const alojamientosFilteredByHotel = data.filter(alojamiento => 
                    alojamiento.tipoAlojamiento.toLowerCase().includes('hotel')
                )
                if(alojamientosFilteredByHotel.length > 0) setHoteles(alojamientosFilteredByHotel)
            } catch(err) {
                console.error(err)
            }
        }
        loadHoteles()
    }, [])

    const hostHasHotel = hoteles.length > 0

    return (
        <section className="container new-alojamiento shadow">
            <h1>Elegí el tipo de alojamiento que queres crear</h1>
            <div className="options">
                <Link to="./departamento">Nuevo Departamento</Link>
                <Link to="./hotel">Nuevo Hotel</Link>
                <Link
                    className={hostHasHotel ? '' : 'disabled'}
                    to={hostHasHotel ? './habitacion' : '.' }
                >Nueva Habitación de Hotel</Link>
            </div>
        </section>
    )
}

export default NewAlojamiento