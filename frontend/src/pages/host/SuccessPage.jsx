import { useSearchParams, useNavigate } from "react-router-dom"
import '../../styles/host/SuccessPage.css'

function SuccessPage() {
    const [searchParams] = useSearchParams()
    const navigate = useNavigate()
    const typeAlojamiento = searchParams.get('type')
    const method = searchParams.get('method')
    
    return (
        <section className="container success-page">
            <h1>Tu {typeAlojamiento} ha sido {method} con exito</h1>
            <button 
                onClick={() => navigate('/host')}
                className="back-btn"
            >
                Volver al Dashboard
            </button>
        </section>
    )
}

export default SuccessPage