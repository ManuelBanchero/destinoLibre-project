import { Link } from "react-router-dom"
import { RiHomeHeartFill as HomeIcon } from "react-icons/ri";
import '../styles/LandingPage.css'


function LandingPage() {
    return (
        <section className="container landing">
            <div className="header">
                <div className="logo">
                    <HomeIcon />
                    <span>Destino Libre</span>
                </div>
                <div className="buttons">
                    <Link
                        to="/login"
                    >Inicia sesión</Link>
                    <Link
                        to="/login-host"
                    >Iniciar sesión como Host</Link>
                </div>
            </div>

            <div className="hero">
                <h1>Descubrí tu próximo destino</h1>
                <h2>Reservá alojamientos únicos. Hoteles, departamentos y más, con la libertad que buscás.</h2>
                <div className="cta-container">
                    <Link 
                        to="/signin"
                        className="btn">Descubrí tu próximo alojamiento</Link>
                    <Link 
                        to="/signin-host"
                        className="btn secondary">Convertite en Host</Link>
                </div>
            </div>

        </section>
    )
}

export default LandingPage