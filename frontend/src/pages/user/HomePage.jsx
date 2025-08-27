import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useSelector } from 'react-redux'

import RentCard from "../../components/RentCard"
import { getAlojamientos } from '../../api'

import '../../styles/user/Home.css'

function HomePage() {
    const [alojamientos, setAlojamientos] = useState([])
    const [searchParams, setSearchParams] = useSearchParams()
    const { user } = useSelector((state) => state.user)
    
    const typeFilter = searchParams.get("type")
    const paisFilter = searchParams.get("pais")
    const ciudadFilter = searchParams.get("ciudad")
    const precioMinimoFilter = searchParams.get("precioMinimo")
    const precioMaximoFilter = searchParams.get("precioMaximo")

    useEffect(() => {
        async function loadAlojamientos() {
            try {
                const data = await getAlojamientos(user.access_token)
                setAlojamientos(data)
            } catch(err) {
                console.error(err)
            }
        }
        loadAlojamientos()
    }, [user.access_token])
    
    const alojamientosFiltrados = alojamientos?.filter(alojamiento => {
        if (typeFilter && alojamiento.tipoAlojamiento.toLowerCase() !== typeFilter.toLowerCase()) {
            return false
        }
        if (paisFilter && !alojamiento.pais.toLowerCase().includes(paisFilter.toLowerCase())) {
            return false
        }
        if (ciudadFilter && !alojamiento.ciudad.toLowerCase().includes(ciudadFilter.toLowerCase())) {
            return false
        }
        if (precioMinimoFilter && alojamiento.precio < parseFloat(precioMinimoFilter)) {
            return false
        }
        if (precioMaximoFilter && alojamiento.precio > parseFloat(precioMaximoFilter)) {
            return false
        }
        
        return true
    })

    const alojamientosCards = alojamientosFiltrados?.map((alojamiento) => 
            <RentCard
                key={alojamiento.id}
                id={alojamiento.id}
                place={`${alojamiento.ciudad}, ${alojamiento.pais}`}
                rate={Math.floor(Math.random() * 5) + 1}
            type={alojamiento.tipoAlojamiento}
            amenities={"Desayuno incluido"}
            price={alojamiento.precio}
            img={alojamiento.imagenesIds ? alojamiento.imagenesIds[0] : null}
        />
    )

    function removeFilter(key) {
        setSearchParams(prevParams => {
            prevParams.delete(key)
            return prevParams
        })
    }

    const activeFilters = []
    if (typeFilter) {
        activeFilters.push({
            key: 'type',
            label: `Tipo: ${typeFilter === 'hotel' ? 'Hotel' : 'Departamento'}`,
            value: typeFilter
        })
    }
    if (paisFilter) {
        activeFilters.push({
            key: 'pais',
            label: `País: ${paisFilter}`,
            value: paisFilter
        })
    }
    if (ciudadFilter) {
        activeFilters.push({
            key: 'ciudad',
            label: `Ciudad: ${ciudadFilter}`,
            value: ciudadFilter
        })
    }
    if (precioMinimoFilter) {
        activeFilters.push({
            key: 'precioMinimo',
            label: `Precio mín: $${precioMinimoFilter}`,
            value: precioMinimoFilter
        })
    }
    if (precioMaximoFilter) {
        activeFilters.push({
            key: 'precioMaximo',
            label: `Precio máx: $${precioMaximoFilter}`,
            value: precioMaximoFilter
        })
    }

    return (
        <section className="home-section">
            <div className="container home">
                {activeFilters.length > 0 && (
                    <div className="active-filters">
                        {activeFilters.map(filter => (
                            <button 
                                key={filter.key}
                                className="active-filter-btn"
                                onClick={() => removeFilter(filter.key)}
                            >
                                {filter.label}
                                <span className="remove-filter">×</span>
                            </button>
                        ))}
                    </div>
                )}
                <div className="alojamientos-grid">
                    {alojamientosCards && alojamientosCards.length > 0 
                        ? alojamientosCards 
                        : <p>No hay alojamientos para mostrar.</p>
                    }
                </div>
            </div>
        </section>
    )
}

export default HomePage