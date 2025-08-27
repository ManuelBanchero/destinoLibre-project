import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { loginUser } from '../Redux/userSlice'
import Error from "../Error"

function LoginHostForm() {
   const [formData, setFormdata] = useState({
           username: '',
           password: '',
    })
    const navigate = useNavigate()
    
    // Redux
    const dispatch = useDispatch()
    const { loading, error } = useSelector((state) => state.user)
    
    async function handleSubmit(e) {
        e.preventDefault()
        try {
            const resultAction = await dispatch(loginUser(formData))
            // check if the login was successful
            if (loginUser.fulfilled.match(resultAction)) {
                navigate('/host')
            } else {
                console.error("Login failed", resultAction)
            }
        } catch (err) {
            console.error(err)
        }
    }

    function handleChange(e) {
        const { name, value } = e.target
        setFormdata(prevFormData => ({
            ...prevFormData,
            [name]: value
        }))
    }

    if (error) return (
        <Error 
            message={error.message}
            status={error.status}
            statusText={error.statusText}
        />
    )

    return (
        <section className="login-form shadow">
            <h1>Iniciar sesión como Host</h1>
            <form
                onSubmit={handleSubmit} 
                method="post"
            >
                <div className="inputs">
                    <div className="input-container">
                        <label htmlFor="email-input">Usuario</label>
                        <input 
                            id="usuario-input"
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="input-container">
                        <label htmlFor="password-input">Contraseña</label>
                        <input 
                            id="password-input"
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>

                    <button
                        disabled={loading}
                    >{loading ? 'Iniciando sesión...' : 'Iniciar sesión'}</button>
                </div>
            </form>

            <Link to="../signin-host">¿Todavía no sos Host? Registrate.</Link>
        </section>
    )
}

export default LoginHostForm