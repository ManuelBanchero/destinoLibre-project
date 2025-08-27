import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { deleteDepartamento, getAlojamientos } from '../../api'
import { AlojamientosContext } from './Alojamientos'
import DeleteConfirmationModal from './DeleteConfirmationModal'
import { useSelector } from 'react-redux'

function DepartamentoHostCard({ data }) {
    const { setAlojamientos } = useContext(AlojamientosContext)
    const [showModal, setShowModal] = useState(false)
    const { user } = useSelector((state) => state.user)

    function handleClick() {
        setShowModal(true)
    }

    function handleDelete() {
        async function callDeleteDepartamento() {
            try {
                await deleteDepartamento(data.id, user.access_token)
                const alojamientos = await getAlojamientos(user.access_token)
                setAlojamientos(alojamientos)
            } catch(err) {
                console.error(err)
            } finally {
                setShowModal(false)
            }
        }
        callDeleteDepartamento()
    }

    return (
        <>
            <div className="alojamiento-card shadow">
                <p className="tipo-alojamiento departamento">Departamento</p>
                <h4>{data.breveDescripcion}</h4>
                <div className="three-cols">
                    <div className="col-one">
                        <p><span>Ambientes</span>: {data.ambientes}</p>
                        <p><span>Tipo</span>: {data.categoria}</p>
                        <p><span>Ciudad</span>: {data.ciudad}</p>
                    </div>

                    <div className="col-two">
                        <p><span>Dormitorios</span>: {data.dormitorios}</p>
                        <p><span>Dirección</span>: {data.direccion}</p>
                        <p><span>Precio por noche</span>: {data.precioPorNoche}</p>
                    </div>

                    <div className="col-three">
                        <Link
                            to={`alojamientos/edit/departamento`}
                            state={data}
                            className='update-btn'
                        >Editar</Link>
                        <button
                            className='delete-btn'
                            onClick={handleClick}
                        >Eliminar</button>
                    </div>
                </div>
            </div>

            {showModal && (
                <DeleteConfirmationModal 
                    onClose={() => setShowModal(false)} 
                    handleDelete={handleDelete}
                    type="departamento"
                />
            )}
        </>
    )
}

export default DepartamentoHostCard