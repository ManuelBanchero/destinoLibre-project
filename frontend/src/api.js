const API_URL = 'http://localhost:8080/api/v1'
 
export async function getAlojamientos(token) {
    const res = await fetch(`${API_URL}/alojamientos`, {
        method: 'GET',
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}` 
        }
    })

    if (!res.ok) {
        throw {
            message: 'Se produjo un error al intentar obtener los alojamientos',
            status: res.status
        }
    }
    return await res.json()
}

export async function getHabitacionesHotel(hotel, token) {
    const res = await fetch(`${API_URL}/habitacion/${hotel}`, {
        method: 'GET',
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    })

    if (!res.ok) {
        throw {
            message: 'Se produjo un error al intentar obtener las habitaciones del hotel',
            status: res.status
        }
    }
    return await res.json()
}

export async function getCarrito(usuario, token) {
    try {
        const response = await fetch(`${API_URL}/carrito/${usuario}`, {
            method: 'GET',
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        })
        
        if (!response.ok) {
            throw {
                message: 'Error al obtener el carrito',
                status: response.status
            }
        }
        const data = await response.json()
        return data
    } catch (error) {
        throw {
            message: error.message,
            status: error.status
        }
    }
}

export async function getAlojamientosByUsername(username, token) {
    const res = await fetch(`${API_URL}/alojamientos/usuario/${username}`, {
        method: 'GET',
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    })

    if (!res.ok) {
        throw {
            message: 'Se produjo un error al intentar obtener los alojamientos por usuario',
            status: res.status
        }
    }
    return await res.json()
}

export async function postDepartamento(departamentoFormData, username, token) {
    departamentoFormData.append('username', username)

    const res = await fetch(`${API_URL}/departamentos`, {
        method: 'POST',
        headers: {
            "Authorization": `Bearer ${token}`
        },
        body: departamentoFormData
    })
    
    if (!res.ok) throw {
        message: 'Se produjo un error al intentar crear el departamento',
        status: res.status
    }
}

export async function postHotel(hotelFormData, username, token) {
    hotelFormData.append('username', username)

    const res = await fetch(`${API_URL}/hoteles`, {
        method: 'POST',
        headers: {
            "Authorization": `Bearer ${token}`
        },
        body: hotelFormData
    })

    if (!res.ok) throw {
        message: 'Se produjo un error al intentar crear el hotel.',
        status: res.status
    }
}

export async function postHabitacion(habitacionFormData, username, token) {

    // Agregar username al FormData
    habitacionFormData.append('gestor', username)

    const res = await fetch(`${API_URL}/habitacion`, {
        method: 'POST',
        headers: {
            "Authorization": `Bearer ${token}`
        },
        body: habitacionFormData
    })

    if (!res.ok) throw {
        message: 'Se produjo un error al intentar crear la habitación',
        status: res.status
    }
}

export async function addCarrito(id, tipoAlojamiento,titularReserva, nombreReserva, checkIn, checkOut, cantidad, precio, username, token) {
    const res = await fetch(`${API_URL}/carrito/${username}/${tipoAlojamiento}/${id}`, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
            titularReserva,
            nombreReserva,
            checkIn,
            checkOut,
            cantidad,
            precio
        })
    })

    if (res.status == 409) throw new Error('Alojamiento no disponible en esa fecha')
    else if (!res.ok) throw new Error ('Se produjo un error al agregar al carrito')
}

export async function getCategorias(token) {
    const res = await fetch(`${API_URL}/categorias`, {
        method: 'GET',
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    })

    if (!res.ok) throw {
        message: 'Se produjo un error al intentar obtener las categorias.',
        status: res.status
    }

    const categorias = await res.json()
    return categorias
}

export async function getAlojamientoByHost(username, token) {
    const res = await fetch(`${API_URL}/alojamientos/gestor/${username}`, {
        method: 'GET',
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    })

    if (!res.ok) throw {
        message: `Se produjo un error al intentar obtener los alojamientos de ${username}`,
        status: res.status
    }

    return await res.json()
}

export async function getAlojamientoByTypeAndId(type, id, token) {
    const res = await fetch(`${API_URL}/alojamientos/${type}/${id}`, {
        method: 'GET',
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    })

    if (!res.ok) throw {
        message: `Se produjo un error al intentar obtener el ${type} ${id}.`,
        status: res.status
    }

    return await res.json()
}

export async function getHabitacionDeHotel(nombreHotel, numeroHabitacion, token) {

    const res = await fetch(`${API_URL}/habitacion/${nombreHotel}/${numeroHabitacion}`, {
        method: 'GET',
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    })

    if (!res.ok) throw {
        message: `Se produjo un error al intentar obtener la habitación ${numeroHabitacion} del hotel ${nombreHotel}.`,
        status: res.status
    }

    return await res.json()
}

export async function getReservas(usuario, token) {
    try {
        const response = await fetch(`${API_URL}/reserva/${usuario}/usuario`, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        })
        
        if (!response.ok) {
            throw {
                message: 'Error al obtener las reservas',
                status: response.status
            }
        }
        return await response.json()
    } catch (error) {
        throw {
            message: error.message || 'Error al obtener las reservas',
            status: error.status
        }
    }
}

export async function getGestorReservas(usuario, token) {

    try {
        const response = await fetch(`${API_URL}/reserva/${usuario}/gestor`, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        })
        
        if (!response.ok) {
            throw {
                message: 'Error al obtener las reservas',
                status: response.status
            }
        }
        return await response.json()
    } catch (error) {
        throw {
            message: error.message || 'Error al obtener las reservas',
            status: error.status
        }
    }
}

export async function getHost(username, token) {

    const res = await fetch(`${API_URL}/gestores/${username}`, {
        method: 'GET',
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    })

    if (!res.ok) throw {
        message: `Se produjo un error al intentar obtener el host ${username}.`,
        status: res.status
    }

    return await res.json()
}

export async function updateDepartamento(departamentoId, departamentoFormData, username, token) {

    departamentoFormData.append('username', username)

    const res = await fetch(`${API_URL}/departamentos/${departamentoId}`, {
        method: 'PUT',
        headers: {
            "Authorization": `Bearer ${token}`
        },
        body: departamentoFormData
    })
    
    if (!res.ok) throw {
        message: 'Se produjo un error al intentar actualizar el departamento',
        status: res.status
    }
}

export async function updateHotel(nombreHotel, hotelFormData, username, token, id) {
    const habitaciones = await getHabitacionesHotel(nombreHotel, token)
    
    // Agregar campos adicionales al FormData
    hotelFormData.append('username', username)
    hotelFormData.append('habitaciones', JSON.stringify(habitaciones))

    const res = await fetch(`${API_URL}/hoteles/${parseInt(id, 10)}`, {
        method: 'PUT',
        headers: {
            "Authorization": `Bearer ${token}`
        },
        body: hotelFormData
    })
    
    if (!res.ok) throw {
        message: 'Se produjo un error al intentar actualizar el hotel',
        status: res.status
    }
} 

export async function updateHabitacion(habitacionFormData, username, token) {
    const hotel = habitacionFormData.get('hotel')
    const numeroHabitacion = habitacionFormData.get('numeroHabitacion')
    
    // Agregar el gestor al FormData
    habitacionFormData.append('gestor', username)

    const res = await fetch(`${API_URL}/habitacion/${username}/${hotel}/${numeroHabitacion}`, {
        method: 'PUT',
        headers: {
            "Authorization": `Bearer ${token}`
        },
        body: habitacionFormData
    })
    
    if (!res.ok) throw new Error({
        message: `Se produjo un error al intentar actualizar la habitación ${numeroHabitacion} del ${hotel}.`,
        status: res.status
    })
}

export async function deleteHabitacion(hotel, numeroHabitacion, token) {
    console.log(`Deleting habitacion ${numeroHabitacion} from hotel ${hotel}`)
    const res = await fetch(`${API_URL}/habitacion/${hotel}/${numeroHabitacion}`, {
        method: 'DELETE',
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    })
    
    if (!res.ok) throw {
        message: `Se produjo un error al intentar eliminar la habitación ${numeroHabitacion} del hotel ${hotel}.`,
        status: res.status
    }
}

export async function deleteDepartamento(departamentoId, token) {

    const res = await fetch(`${API_URL}/departamentos/${departamentoId}`, {
        method: 'DELETE',
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    })
    
    if (!res.ok) throw {
        message: 'Se produjo un error al intentar eliminar el departamento',
        status: res.status
    }
}

export async function deleteHotel(hotel, token) {

    const res = await fetch(`${API_URL}/hoteles/${hotel}`, {
        method: 'DELETE',
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    })
    
    if (!res.ok) throw {
        message: `Se produjo un error al intentar eliminar el hotel ${hotel}`,
        status: res.status
    }
}

export async function removeFromCart(itemId, itemType, username, token) {
    try {
        const response = await fetch(`${API_URL}/carrito/${username}/${itemType}/${itemId}`, {
            method: 'DELETE',
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        })
        
        if (!response.ok) {
            throw {
                message: `Error al eliminar el ${itemType} del carrito`,
                status: response.status
            }
        }
        return true
    } catch (error) {
        throw {
            message: error.message,
            status: error.status
        }
    }
}
export async function createReservaFromCarrito(username, token) {
    try {
        const res = await fetch(`${API_URL}/reserva/${username}`, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        })

        if (!res.ok) {
            const errorData = await res.json().catch(() => ({}))
            throw {
                message: errorData.message || 'Error al crear la reserva',
                status: res.status
            }
        }
        
        return await res.json()
    } catch (error) {
        throw {
            message: error.message || 'Error al crear la reserva',
            status: error.status || 500
        }
    }
}

export async function getImagenById(idImagen, token) {
    const res = await fetch(`${API_URL}/imagenes/${idImagen}`, {
        method: 'GET',
        headers: {
            "Authorization": `Bearer ${token}`
        }
    })

    if (!res.ok) throw new Error('Se produjo un error al intentar obtener la imagen')

    const imagen = await res.blob()
    return imagen
}

export async function getImagenesByAlojamiento(idAlojamiento, token) {
    const res = await fetch(`${API_URL}/imagenes/alojamiento/${idAlojamiento}`, {
        method: 'GET',
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    })

    if (!res.ok) throw new Error('Se produjo un error al intentar obtener las imágenes del alojamiento')

    return await res.json()
}

export async function getImagenesByHabitacion(idHabitacion, token) {
    const res = await fetch(`${API_URL}/imagenes/habitacion/${idHabitacion}`, {
        method: 'GET',
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    })

    if (!res.ok) throw new Error('Se produjo un error al intentar obtener las imágenes de la habitación')

    return await res.json()
}
