import { useEffect, useState, createContext } from 'react'
import { Link } from 'react-router-dom'
import { getAlojamientoByHost, getAlojamientoByTypeAndId } from '../../api'
import Error from '../Error'
import DepartamentoHostCard from './DepartamentoHostCard'
import HotelHostCard from './HotelHostCard'
import '../../styles/host/Dashboard.css'
import { useSelector } from 'react-redux'

const AlojamientosContext = createContext()

function Alojamientos() {
    const [alojamientos, setAlojamientos] = useState([])
    const [alojamientosDescripciones, setAlojamientosDescripciones] = useState([])
    const [error, setError] = useState(null)
    const { user } = useSelector((state) => state.user)

    useEffect(() => {
        async function loadAlojamientos() {
            try {
                const data = await getAlojamientoByHost(user.username, user.access_token)
                setAlojamientos(data)
            } catch(err) {
                console.error(err)
                setError(err)
            }
        }
        loadAlojamientos()
    }, [])

    useEffect(() => {
        async function fetchDetalles() {
            try {
                const detalles = await Promise.all(
                    alojamientos.map(async alojamiento => {
                        const tipoAlojamiento = alojamiento.tipoAlojamiento.toLowerCase()
                        const idAlojamiento = alojamiento.id
                        const data = await getAlojamientoByTypeAndId(tipoAlojamiento, idAlojamiento, user.access_token)
                        
                        if (tipoAlojamiento === 'departamento') return <DepartamentoHostCard data={data}/>
                        else return <HotelHostCard data={data}/>
                    })
                )
                setAlojamientosDescripciones(detalles)
            } catch(err) {
                console.error(err)
                setError(err)
            }
        }

        if (alojamientos.length > 0) {
            fetchDetalles()
        }
    }, [alojamientos])

    if(error) return (
        <Error 
            message={error.message}
            status={error.status}
        />
    )

    return (
        <AlojamientosContext.Provider value={{setAlojamientos}}>
            <section className="alojamientos-list shadow">
                <div className="header">
                    <h2>Mis Alojamientos</h2>
                    <Link to="./alojamientos/nuevo" className="add-btn">
                        + Agregar Alojamiento
                    </Link>
                </div>
                <div className="alojamientos-container">
                    {alojamientos.length > 0 
                        ? alojamientosDescripciones 
                        : <p>Todavía no tenes alojamientos.</p>
                    }
                </div>
            </section>
        </AlojamientosContext.Provider>
    )
}

export default Alojamientos
export { AlojamientosContext }