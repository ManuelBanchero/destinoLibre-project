import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { changeUserRole } from '../../components/Redux/accountSlice'
import '../../styles/admin/AccountsList.css'

const AccountsList = () => {
  const [activeTab, setActiveTab] = useState('users')
  const dispatch = useDispatch()
  const { user } = useSelector(state => state.user)
  const { usuarios, gestores, admins, loadingUsuarios, loadingGestores, loadingAdmins } = useSelector(state => state.accounts)
  const [error, setError] = useState(null)

  const handleRoleChange = async (username, role) => {
    try {
      setError(null)
      await dispatch(changeUserRole({ username, role, access_token: user.access_token })).unwrap()

    } catch (err) {
      setError(err.message || 'Error al actualizar el rol del usuario')
    }
  }

  const capitalizeRole = (role) => {
    if (!role) return ''
    return role.charAt(0).toUpperCase() + role.slice(1).toLowerCase()
  }

  return (
    <div className="accounts-list-container">
      <h1>Gestión de Cuentas</h1>
      <div className="account-tabs">
        <button 
          className={activeTab === 'users' ? 'active' : ''} 
          onClick={() => setActiveTab('users')}
        >
          Usuarios
        </button>
        <button 
          className={activeTab === 'managers' ? 'active' : ''} 
          onClick={() => setActiveTab('managers')}
        >
          Gestores
        </button>
        <button 
          className={activeTab === 'admins' ? 'active' : ''} 
          onClick={() => setActiveTab('admins')}
        >
          Administradores
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loadingUsuarios || loadingGestores || loadingAdmins ? (
        <div className="loading-message">Cargando usuarios...</div>
      ) : (
        <div className="accounts-grid">
          {activeTab === 'users' && usuarios.map(user => (
            <div key={user.id} className="account-card">
              <img src={user.avatar || '/default-avatar.png'} alt="Avatar" />
              <h3>{user.username}</h3>
              <p>Nombre: {user.nombre}, {user.apellido}</p>
              <p>Email: {user.email}</p>
              <p>Rol actual: {capitalizeRole(user.rolUsuario)}</p>
              <select 
                value={user.rolUsuario}
                onChange={(e) => handleRoleChange(user.username, e.target.value)}
              >
                <option value="CLIENTE">Cliente</option>
                <option value="ADMINISTRADOR">Administrador</option>
              </select>
            </div>
          ))}

          {activeTab === 'managers' && gestores.map(gestor => (
            <div key={gestor.id} className="account-card">
              <img src={gestor.avatar || '/default-avatar.png'} alt="Avatar" />
              <h3>{gestor.username}</h3>
              <p>Nombre: {gestor.nombre}</p>
              <p>Email: {gestor.email}</p>
              <p>Rol actual: {capitalizeRole(gestor.role)}</p>
            </div>
          ))}

          {activeTab === 'admins' && admins.map(admin => (
            <div key={admin.id} className="account-card">
              <img src={admin.avatar || '/default-avatar.png'} alt="Avatar" />
              <h3>{admin.username}</h3>
              <p>Nombre: {admin.nombre}, {admin.apellido}</p>
              <p>Email: {admin.email}</p>
              <p>Rol actual: {capitalizeRole(admin.rolUsuario)}</p>
              <select 
                value={admin.rolUsuario}
                onChange={(e) => handleRoleChange(admin.username, e.target.value)}
              >
                <option value="CLIENTE">Cliente</option>
                <option value="ADMINISTRADOR">Administrador</option>
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default AccountsList
