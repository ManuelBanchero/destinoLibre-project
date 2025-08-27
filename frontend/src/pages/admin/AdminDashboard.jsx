import React from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import '../../styles/admin/AdminDashboard.css'

const AdminDashboard = () => {
  const location = useLocation();
  const isMainDashboard = location.pathname === '/app/admin';
  const { usuarios, gestores, admins } = useSelector(state => state.accounts);
  const { categorias } = useSelector(state => state.categorias);
  
  return (
    <div className="admin-dashboard">
      {isMainDashboard ? (
        <>
          <h1>Panel de Administración</h1>

          <div className="dashboard-grid">
            <Link to="cuentas" className="dashboard-card">
              <div className="card-content">
                <h2>Gestión de Cuentas</h2>
                <p>Administrar usuarios, gestores y administradores</p>
                <div className="placeholder-stats">
                  <span>Usuarios activos: {usuarios.length || 0}</span>
                  <span>Gestores: {gestores.length || 0}</span>
                  <span>Administradores: {admins.length || 0}</span>
                </div>
              </div>
            </Link>

            <Link to="categorias" className="dashboard-card">
              <div className="card-content">
                <h2>Gestión de Categorías</h2>
                <p>Administrar categorías de alojamientos</p>
                <div className="placeholder-stats">
                  <span>Categorías activas: {categorias.length || 0}</span>
                </div>
              </div>
            </Link>
          </div>

          <div className="dashboard-stats">
            <h2>Estadísticas Generales</h2>
            <div className="stats-grid">
            </div>
          </div>
        </>
      ) : (
        <Outlet />
      )}
    </div>
  )
}

export default AdminDashboard
