import { useNavigate } from "react-router-dom"
import '../../styles/user/Profile.css'
import { useDispatch, useSelector } from 'react-redux'
import { logout, updateUserInfo } from '../../components/Redux/userSlice'
import { useState, useEffect } from 'react'

function ProfilePage() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { user, loading } = useSelector((state) => state.user)
    const [editing, setEditing] = useState(null)
    const [editValue, setEditValue] = useState("")
    const [error, setError] = useState(null)
    const [localUser, setLocalUser] = useState(user)

    useEffect(() => {
        if (user && !localUser) {
            setLocalUser(user)
        }
    }, [user, localUser])

    function handleLogout() {
        dispatch(logout())
        navigate('/')
    }

    function handleClickReservas() {
        navigate('/app/reservas')
    }

    function handleClickHistorial() {
        navigate('/app/reservas/historial')
    }

    const handleEdit = (field, value) => {
        setEditing(field)
        setEditValue(value)
    }

    const handleCancel = () => {
        setEditing(null)
        setEditValue("")
    }


    const handleSave = async (field) => {
        try {
            if (field === 'password' && editValue.length < 6) {
                setError('La contraseña debe tener al menos 6 caracteres')
                return
            }

            const currentUsername = localUser.username;

            const updateData = {
                nombre: field === 'nombre' ? editValue : localUser.nombre,
                apellido: field === 'apellido' ? editValue : localUser.apellido,
                username: field === 'username' ? editValue : localUser.username,
                password: field === 'password' ? editValue : localUser.password,
                email: field === 'email' ? editValue : localUser.email,
                telefono: field === 'telefono' ? editValue : localUser.telefono
            }

            console.log("Updating user info:", currentUsername)
            const response = await dispatch(updateUserInfo({ 
                username: currentUsername, 
                userData: updateData, 
                token: localUser.access_token 
            })).unwrap()

            setLocalUser(prevUser => ({
                ...prevUser,
                ...response
            }))
            setError(null)
            setEditing(null)
            setEditValue("")
        } catch (error) {
            if (error.status === 409) {
                if (field === 'username') {
                    setError('Este nombre de usuario ya está en uso')
                } else if (field === 'email') {
                    setError('Este email ya está registrado')
                } else if (field === 'telefono') {
                    setError('Este teléfono ya está registrado')
                } else {
                    setError(error.message)
                }
            } else {
                setError('Error al actualizar el perfil')
            }
        }
    }

    const renderField = (label, value, field, isPassword = false, isEditable = true) => {
        const isEditing = editing === field

        return (
            <div className={`user-field ${isEditing ? 'editing' : ''}`}>
                <strong>{label}</strong>
                <div className="field-content">
                    {isEditing ? (
                        <div className="edit-controls">
                            <input
                                type={isPassword ? "password" : "text"}
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                                autoFocus
                                disabled={loading}
                            />
                            <button 
                                onClick={() => handleSave(field)} 
                                className="save-btn"
                                disabled={loading}
                            >
                                <i className="fas fa-check"></i>
                            </button>
                            <button 
                                onClick={handleCancel} 
                                className="cancel-btn"
                                disabled={loading}
                            >
                                <i className="fas fa-times"></i>
                            </button>
                        </div>
                    ) : (
                        <>
                            <span>{isPassword ? '••••••••' : (value || 'No disponible')}</span>
                            {isEditable && (
                                <button 
                                    className="edit-btn"
                                    onClick={() => handleEdit(field, isPassword ? '' : (value || ''))}
                                >
                                    <i className="fas fa-pencil-alt"></i>
                                </button>
                            )}
                        </>
                    )}
                    {error && editing === field && (
                        <div className="error-message">{error}</div>
                    )}
                </div>
            </div>
        )
    }

    return (
        <section className="container perfil">
            {user && (
                <div className="user-info">
                    <h2>Mi Perfil</h2>
                    <div className="user-details">
                        {renderField("Username", localUser.username, "username")}
                        {renderField("Nombre", localUser.nombre, "nombre")}
                        {localUser.tipoUsuario === 'usuario' && 
                            renderField("Apellido", localUser.apellido, "apellido")
                        }
                        {renderField("Contraseña", "", "password", true)}
                        {renderField("Email", localUser.email, "email")}
                        {renderField("Teléfono", localUser.telefono, "telefono")}
                    </div>
                </div>
            )}
            
            <div className="profile-buttons">
                <button 
                    className="btn-profile"
                    onClick={handleClickReservas}
                >
                    <i className="fas fa-calendar-alt"></i>
                    Mis reservas
                </button>
                <button 
                    className="btn-profile"
                    onClick={handleClickHistorial}
                >
                    <i className="fas fa-history"></i>
                    Historial de reservas
                </button>
                <button 
                    className="btn-profile logout"
                    onClick={handleLogout}
                >
                    <i className="fas fa-sign-out-alt"></i>
                    Cerrar sesión
                </button>
            </div>
        </section>
    )
}

export default ProfilePage