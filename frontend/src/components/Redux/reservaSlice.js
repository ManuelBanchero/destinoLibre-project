import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"

const baseURL = 'http://localhost:8080/api/v1'

export const getReservas = createAsyncThunk('reservas/getReservas', async ({username, access_token}) => {
    const { data } = await axios.get(`${baseURL}/reserva/${username}/usuario`, {
      headers: {
        Authorization: `Bearer ${access_token}`
      }
    })
    return data
})

export const createReservaFromCarrito = createAsyncThunk('reservas/createReservaFromCarrito', async ({username, token}) => {
    const { data } = await axios.post(`${baseURL}/reserva/${username}`, {}, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    return data
})

export const finalizarReserva = createAsyncThunk('reservas/finalizarReserva', async ({itemId, tipo, token}) => {
    const { data } = await axios.put(`${baseURL}/reserva/${itemId}/finalizar?tipo=${tipo}`, {}, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    return data
})

const reservasSlice = createSlice({
    name: 'reservas',
    initialState: {
        reservas: [
            {
                habitaciones: [],
                departamentos: [],
            }
        ],
        loading: false,
        error: null
    }, 
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getReservas.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(getReservas.fulfilled, (state, action) => {
                state.loading = false
                state.reservas = action.payload
            })
            .addCase(getReservas.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
            .addCase(createReservaFromCarrito.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(createReservaFromCarrito.fulfilled, (state, action) => {
                state.loading = false
                state.reservas = [...state.reservas, action.payload]
            })
            .addCase(createReservaFromCarrito.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
            .addCase(finalizarReserva.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(finalizarReserva.fulfilled, (state, action) => {
                state.loading = false
                // revisar despus si se peude hacer mas eficiente o cortita
                const { itemId, tipo } = action.meta.arg
                
                state.reservas = state.reservas.map(reserva => {
                    if (tipo === 'habitacion' && reserva.habitaciones) {
                        return {
                            ...reserva,
                            habitaciones: reserva.habitaciones.map(habitacion => 
                                habitacion.id === itemId 
                                    ? { ...habitacion, estado: 'finalizada' }
                                    : habitacion
                            )
                        }
                    } else if (tipo === 'departamento' && reserva.departamentos) {
                        return {
                            ...reserva,
                            departamentos: reserva.departamentos.map(departamento => 
                                departamento.id === itemId 
                                    ? { ...departamento, estado: 'finalizada' }
                                    : departamento
                            )
                        }
                    }
                    return reserva
                })
            })
            .addCase(finalizarReserva.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
    }
})

export default reservasSlice.reducer