import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { createReview } from '../Redux/reviewSlice'

function ReviewForm({ username, alojamientoId, onSuccess }) {
    const dispatch = useDispatch()
    const { user } = useSelector((state) => state.user)
    const { loading, error } = useSelector((state) => state.reviews)
    
    const [formData, setFormData] = useState({
        rating: 5,
        comment: ''
    })
    
    const [formErrors, setFormErrors] = useState({})

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
        
        // Limpiar errores cuando el usuario empieza a escribir
        if (formErrors[name]) {
            setFormErrors(prev => ({
                ...prev,
                [name]: ''
            }))
        }
    }

    const validateForm = () => {
        const errors = {}
        
        if (!formData.rating || formData.rating < 1 || formData.rating > 5) {
            errors.rating = 'La calificación debe ser entre 1 y 5 estrellas'
        }
        
        if (!formData.comment.trim()) {
            errors.comment = 'El comentario es requerido'
        } else if (formData.comment.trim().length < 10) {
            errors.comment = 'El comentario debe tener al menos 10 caracteres'
        }
        
        setFormErrors(errors)
        return Object.keys(errors).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        
        if (!validateForm()) return
        
        try {
            await dispatch(createReview({
                username,
                alojamientoId,
                rating: parseInt(formData.rating),
                comment: formData.comment.trim(),
                access_token: user.access_token
            })).unwrap()
            
            // Llamar al callback de éxito
            onSuccess?.()
        } catch (error) {
            console.error('Error al crear la reseña:', error)
        }
    }

    const renderStars = () => {
        const stars = []
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <button
                    key={i}
                    type="button"
                    className={`star ${i <= formData.rating ? 'active' : ''}`}
                    onClick={() => setFormData(prev => ({ ...prev, rating: i }))}
                >
                    ★
                </button>
            )
        }
        return stars
    }

    return (
        <div className="review-form-container">
            <form onSubmit={handleSubmit} className="review-form">
                <div className="form-group">
                    <label htmlFor="rating">Calificación:</label>
                    <div className="stars-container">
                        {renderStars()}
                        <span className="rating-text">({formData.rating}/5)</span>
                    </div>
                    {formErrors.rating && <span className="error-message">{formErrors.rating}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="comment">Comentario:</label>
                    <textarea
                        id="comment"
                        name="comment"
                        value={formData.comment}
                        onChange={handleChange}
                        placeholder="Comparte tu experiencia..."
                        rows="6"
                        className={formErrors.comment ? 'error' : ''}
                    />
                    {formErrors.comment && <span className="error-message">{formErrors.comment}</span>}
                </div>

                {error && (
                    <div className="error-message global-error">
                        {error}
                    </div>
                )}

                <div className="form-actions">
                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary"
                    >
                        {loading ? 'Enviando...' : 'Enviar Reseña'}
                    </button>
                </div>
            </form>
        </div>
    )
}

export default ReviewForm
