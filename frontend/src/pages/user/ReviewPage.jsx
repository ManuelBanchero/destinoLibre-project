import { useSearchParams, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import ReviewForm from '../../components/user/ReviewForm'
import Error from '../../components/Error'
import '../../styles/user/Review.css'

function ReviewPage() {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const { user } = useSelector((state) => state.user)
    
    const alojamientoId = searchParams.get('alojamientoId')
    const alojamientoName = searchParams.get('alojamientoName') || 'Alojamiento'
    
    // Verificar que el usuario esté logueado
    if (!user || !user.username) {
        return <Error message="Debes estar logueado para escribir una reseña" status="401" />
    }
    
    // Verificar que tengamos el alojamientoId
    if (!alojamientoId) {
        return <Error message="No se encontró el alojamiento para reseñar" status="400" />
    }
    
    const handleReviewSuccess = () => {
        navigate('/app/reservas/historial')
    }

    return (
        <main className="review-page container">
            <div className="page-header">
                <h1>Escribir Reseña</h1>
                <Link to="/app/reservas/historial" className="btn-back">
                    Volver al Historial
                </Link>
            </div>
            
            <div className="review-container">
                <div className="review-header">
                    <h2>Califica tu experiencia en: {alojamientoName}</h2>
                    <p>Comparte tu opinión para ayudar a otros huéspedes</p>
                </div>
                
                <ReviewForm 
                    username={user.username}
                    alojamientoId={alojamientoId}
                    onSuccess={handleReviewSuccess}
                />
            </div>
        </main>
    )
}

export default ReviewPage
