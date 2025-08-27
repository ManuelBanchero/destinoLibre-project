import { useEffect  } from "react"
import { useSearchParams } from "react-router-dom"
import RentCard from "../../components/RentCard"
import { useDispatch, useSelector } from "react-redux"
import { fetchAlojamientos } from "../../components/Redux/alojamientosSlice"

import '../../styles/user/Home.css'

function Alojamientos() {
    const dispatch = useDispatch()
    const {items: alojamientos, loading, error} = useSelector(state => state.alojamientos)
    const [searchParams, setSearchParams] = useSearchParams()
    const host = searchParams.get('host')
    const typeFilter = searchParams.get('type')

    useEffect(() => {
        dispatch(fetchAlojamientos())
    }, [dispatch]);
    

    if (loading) return <p>Cargando alojamientos...</p>
    if (error) return <p>Error al cargar alojamientos: {error}</p>

    const alojamientosFiltrados = typeFilter
        ? alojamientos?.filter(alojamiento => 
            alojamiento.tipoAlojamiento.toLowerCase() === typeFilter.toLowerCase())
        : alojamientos

    const alojamientosCards = alojamientosFiltrados?.map((alojamiento) => 
        <RentCard
            key={alojamiento.id} 
            id={alojamiento.id}
            place={`${alojamiento.ciudad}, ${alojamiento.pais}`}
            rate={Math.floor(Math.random() * 5) + 1}
            type={alojamiento.tipoAlojamiento}
            amenities={"Desayuno incluido"}
            price={alojamiento.precio}
            img={alojamiento.imagenes[0]}
        />
    )

    const hotelFilterActive = typeFilter === 'hotel'
    const departamentoFilterActive = typeFilter === 'departamento'

    function handleFilterChange(key, value) {
        setSearchParams(prevParams => {
            if (value === null || value === typeFilter)
                prevParams.delete(key)
            else prevParams.set(key, value)
            return prevParams
        })
    }

    return (
        <section className="home-section">
            <div className="container">
                <ul className="filterBy">
                    <li>
                        <button 
                            className={`filter host ${host && 'active'}`}
                            onClick={() => handleFilterChange('host', null)}
                        >Host</button>
                    </li>

                    <li>
                        <button 
                            className={`filter hoteles ${hotelFilterActive && 'active'}`}
                            onClick={() => handleFilterChange('type', 'hotel')}
                        >Hoteles</button>
                    </li>
                    <li>
                        <button 
                            className={`filter departamentos ${departamentoFilterActive && 'active'}`}
                            onClick={() => handleFilterChange('type', 'departamento')}
                        >Departamentos</button>
                    </li>

                    <li>
                        <button 
                            className="filter ubicacion"
                            onClick={() => handleFilterChange('ubicacion', null)}
                        >Ubicación</button>
                    </li>
                    <li>
                        <button
                            className="clear-filter"
                            onClick={() => setSearchParams('')}
                        >Limpiar filtros</button>
                    </li>
                </ul>
            </div>
            <div className="container home">
                {alojamientosCards ? alojamientosCards :<p>No hay alojamientos para mostrar.</p>}
            </div>
        </section>
    )
}

export default Alojamientos