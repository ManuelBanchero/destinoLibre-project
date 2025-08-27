import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from "axios"

const baseURL = 'http://localhost:8080/api/v1'

export const getCarrito = createAsyncThunk(
  'carrito/getCarrito',
    async ({ username, access_token }) => {
        const { data } = await axios.get(`${baseURL}/carrito/${username}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${access_token}`
            }
        });
        return data;
    }
);

export const addCarrito = createAsyncThunk(
  'carrito/addCarrito',
  async ({ id, tipoAlojamiento, titularReserva, nombreReserva, checkIn, checkOut, cantidad, precio, username, token }) => {
    await axios.post(
      `${baseURL}/carrito/${username}/${tipoAlojamiento}/${id}`,
      {
        titularReserva,
        nombreReserva,
        checkIn,
        checkOut,
        cantidad,
        precio
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      }
    );
    const { data } = await axios.get(`${baseURL}/carrito/${username}`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    });
    return data;
  }
);

export const removeFromCart = createAsyncThunk(
  'carrito/removeFromCarrito',
  async ({ itemId, itemType, username, token }) => {
    await axios.delete(`${baseURL}/carrito/${username}/${itemType}/${itemId}`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    });
    // Retornar el carrito actualizado
    const { data } = await axios.get(`${baseURL}/carrito/${username}`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    });
    return data;
  }
);

const carritoSlice = createSlice({
    name: 'carrito',
    initialState: {
        carrito: {},
        loading: false,
        error: null
    },
    reducers: {
        limpiarCarrito: (state) => {
            state.carrito = {
                habitaciones: [],
                departamentos: []
            };
            state.loading = false;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getCarrito.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getCarrito.fulfilled, (state, action) => {
                state.loading = false;
                state.carrito = action.payload;
            })
            .addCase(getCarrito.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(addCarrito.fulfilled, (state, action) => {
                state.loading = false;
                state.carrito = action.payload;
            })
            .addCase(removeFromCart.fulfilled, (state, action) => {
                state.loading = false;
                state.carrito = action.payload;
            });
    }
});

export const { limpiarCarrito } = carritoSlice.actions;

export default carritoSlice.reducer;