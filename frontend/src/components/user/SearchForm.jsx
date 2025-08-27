import { useState, useEffect } from "react"
import { useSearchParams } from "react-router-dom"

import { FaSearch as SearchIcon } from "react-icons/fa";

function SearchForm() {
    const [searchParams, setSearchParams] = useSearchParams()
    
    const [formData, setFormdata] = useState({
        pais: searchParams.get("pais") || "",
        ciudad: searchParams.get("ciudad") || "",
        precioMinimo: searchParams.get("precioMinimo") || "",
        precioMaximo: searchParams.get("precioMaximo") || "",
        tipoAlojamiento: searchParams.get("type") || ""
    })

    useEffect(() => {
        setFormdata({
            pais: searchParams.get("pais") || "",
            ciudad: searchParams.get("ciudad") || "",
            precioMinimo: searchParams.get("precioMinimo") || "",
            precioMaximo: searchParams.get("precioMaximo") || "",
            tipoAlojamiento: searchParams.get("type") || ""
        })
    }, [searchParams])

    function handleSubmit(e) {
        e.preventDefault()

        const newSearchParams = new URLSearchParams(searchParams)

        newSearchParams.delete("pais")
        newSearchParams.delete("ciudad")
        newSearchParams.delete("precioMinimo")
        newSearchParams.delete("precioMaximo")
        newSearchParams.delete("type")

        if (formData.pais) newSearchParams.set("pais", formData.pais)
        if (formData.ciudad) newSearchParams.set("ciudad", formData.ciudad)
        if (formData.precioMinimo) newSearchParams.set("precioMinimo", formData.precioMinimo)
        if (formData.precioMaximo) newSearchParams.set("precioMaximo", formData.precioMaximo)
        if (formData.tipoAlojamiento) newSearchParams.set("type", formData.tipoAlojamiento)
        
        setSearchParams(newSearchParams)
    }

    function handleChange(e) {
        const { name, value } = e.target
        setFormdata(prevFormData => ({
            ...prevFormData,
            [name]: value
        }))
    }

    return (
        <div className="container form">
            <form 
                onSubmit={handleSubmit} 
                method="post"
                className="shadow"
            >
                <div className="inputs">
                    <div className="input-container">
                        <label htmlFor="pais-input">País</label>
                        <input 
                            type="text"
                            name="pais"
                            id="pais-input"
                            placeholder="Ej: Argentina"
                            value={formData.pais}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="input-container">
                        <label htmlFor="ciudad-input">Ciudad</label>
                        <input 
                            type="text"
                            name="ciudad"
                            id="ciudad-input"
                            placeholder="Ej: Buenos Aires"
                            value={formData.ciudad}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="input-container">
                        <label htmlFor="precio-min-input">Precio mínimo</label>
                        <input 
                            type="number"
                            name="precioMinimo"
                            id="precio-min-input"
                            placeholder="Ej: 100"
                            min="0"
                            value={formData.precioMinimo}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="input-container">
                        <label htmlFor="precio-max-input">Precio máximo</label>
                        <input 
                            type="number"
                            name="precioMaximo"
                            id="precio-max-input"
                            placeholder="Ej: 1000"
                            min="0"
                            value={formData.precioMaximo}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="input-container">
                        <label htmlFor="tipo-input">Tipo de alojamiento</label>
                        <select 
                            name="tipoAlojamiento"
                            id="tipo-input"
                            value={formData.tipoAlojamiento}
                            onChange={handleChange}
                        >
                            <option value="">Todos</option>
                            <option value="hotel">Hotel</option>
                            <option value="departamento">Departamento</option>
                        </select>
                    </div>
                </div>

                {/* cambiar por un aplicar o algo del estilo @manu */}
                <button><SearchIcon /></button>
            </form>
        </div>
    )
}

export default SearchForm