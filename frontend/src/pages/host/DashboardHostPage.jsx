import '../../styles/host/Dashboard.css'
import Alojamientos from '../../components/host/Alojamientos'


function DashboardPage() {
    return (
        <main className="container host-dashboard">
            <div className="stats">
                <div className="stat-card shadow">
                    <h3>Total Alojamientos</h3>
                    <p className="value">12</p>
                </div>
                <div className="stat-card shadow">
                    <h3>Reservas Activas</h3>
                    <p className="value">8</p>
                </div>
                <div className="stat-card shadow">
                    <h3>Ingresos del Mes</h3>
                    <p className="value">$45,600</p>
                </div>
            </div>

            <Alojamientos />

        </main>
    )
}

export default DashboardPage