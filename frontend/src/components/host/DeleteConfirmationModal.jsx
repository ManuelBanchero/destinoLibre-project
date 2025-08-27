import { useEffect } from "react"
import '../../styles/host/DeleteConfirmationModal.css'

function DeleteConfirmationModal({ onClose, handleDelete, type = "alojamiento" }) {
  useEffect(() => {
    function handleOutsideClick(e) {
      if (e.target.classList.contains("modal-overlay")) {
        onClose()
      }
    }

    window.addEventListener("click", handleOutsideClick)
    return () => window.removeEventListener("click", handleOutsideClick)
  }, [onClose])

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>×</button>
        <p className="modal-question">¿Estás seguro que querés eliminar el {type}?</p>
        <div className="modal-actions">
          <button className="cancel-btn" onClick={onClose}>Cancelar</button>
          <button className="delete-btn" onClick={handleDelete}>Eliminar</button>
        </div>
      </div>
    </div>
  )
}

export default DeleteConfirmationModal