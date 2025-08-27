import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getCategorias, createCategoria, deleteCategoria } from '../../components/Redux/categoriaSlice'
import '../../styles/admin/CategoriasPage.css'

const CategoriasPage = () => {
  const dispatch = useDispatch()
  const { categorias, loading, error } = useSelector(state => state.categorias)
  const { user } = useSelector(state => state.user)
  const [showAddModal, setShowAddModal] = useState(false)
  const [newCategoriaName, setNewCategoriaName] = useState('')

  useEffect(() => {
    dispatch(getCategorias({ token: user.access_token }))
  }, [dispatch, user.access_token])

  const handleDeleteCategoria = async (categoriaId) => {
    try {
      await dispatch(deleteCategoria({ categoriaId, token: user.access_token })).unwrap()
    } catch (err) {
      console.error('Error al eliminar categoría:', err)
    }
  }

  const handleAddCategoria = async () => {
    if (!newCategoriaName.trim()) return
    
    try {
      await dispatch(createCategoria({ nombre: newCategoriaName, token: user.access_token })).unwrap()
      setNewCategoriaName('')
      setShowAddModal(false)
    } catch (err) {
      console.error('Error al crear categoría:', err)
    }
  }

  return (
    <div className="categorias-container">
      <h1>Gestión de Categorías</h1>

      {loading ? (
        <div className="loading">Cargando categorías...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : (
        <div className="categorias-grid">
          {categorias.map(categoria => (
            <div key={categoria.id} className="categoria-card">
              <h3>{categoria.nombre}</h3>
              <button 
                className="delete-btn"
                onClick={() => handleDeleteCategoria(categoria.id)}
              >
                Eliminar
              </button>
            </div>
          ))}
        </div>
      )}

      <button 
        className="add-categoria-btn"
        onClick={() => setShowAddModal(true)}
      >
        + Añadir Nueva Categoría
      </button>

      {showAddModal && (
        <div className="modal">
          <h2>Nueva Categoría</h2>
          <input
            type="text"
            placeholder="Nombre de la categoría"
            value={newCategoriaName}
            onChange={(e) => setNewCategoriaName(e.target.value)}
          />
          <button onClick={handleAddCategoria}>Guardar</button>
          <button onClick={() => {
            setShowAddModal(false)
            setNewCategoriaName('')
          }}>Cancelar</button>
        </div>
      )}
    </div>
  )
}

export default CategoriasPage
