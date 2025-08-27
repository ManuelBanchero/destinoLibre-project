import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const baseURL = 'http://localhost:8080/api/v1'

export const getUsuarios = createAsyncThunk(
    'account/getUsuarios',
    async (access_token) => {
        const res = await axios.get(`${baseURL}/usuarios`, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${access_token}`
            }
        })
        return res.data
    }
)

export const getGestores = createAsyncThunk(
    'account/getGestores',
    async (access_token) => {
        const res = await axios.get(`${baseURL}/gestores`, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${access_token}`
            }
        })
        return res.data
    }
)

export const getAdmins = createAsyncThunk(
    'account/getAdmins',
    async (access_token) => {
        const res = await axios.get(`${baseURL}/usuarios/admins`, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${access_token}`
            }
        })
        return res.data
    }
)


export const changeUserRole = createAsyncThunk(
    'account/changeUserRole',
    async ({ username, role, access_token }) => {
        console.log(access_token)
        const res = await axios.put(`${baseURL}/usuarios/convertToRole/${username}?role=${role}`,{}, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${access_token}`
            }
        })
        return { username, role, updatedUser: res.data }
    }
)

const accountSlice = createSlice({
    name: 'account',
    initialState: {
        usuarios: [],
        gestores: [],
        admins: [],
        loadingUsuarios: false,
        loadingGestores: false,
        loadingAdmins: false,
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Fetch Usuarios
            .addCase(getUsuarios.pending, (state) => {
                state.loadingUsuarios = true
                state.error = null
            })
            .addCase(getUsuarios.fulfilled, (state, action) => {
                state.loadingUsuarios = false
                state.usuarios = [...state.usuarios, ...action.payload]
            })
            .addCase(getUsuarios.rejected, (state, action) => {
                state.loadingUsuarios = false
                state.error = action.payload
            })
            // Fetch Gestores
            .addCase(getGestores.pending, (state) => {
                state.loadingGestores = true
                state.error = null
            })
            .addCase(getGestores.fulfilled, (state, action) => {
                state.loadingGestores = false
                state.gestores = [...state.gestores, ...action.payload]
            })
            .addCase(getGestores.rejected, (state, action) => {
                state.loadingGestores = false
                state.error = action.payload
            })
            // Fetch Admins
            .addCase(getAdmins.pending, (state) => {
                state.loadingAdmins = true
                state.error = null
            })
            .addCase(getAdmins.fulfilled, (state, action) => {
                state.loadingAdmins = false
                state.admins = [...state.admins, ...action.payload]
            })
            .addCase(getAdmins.rejected, (state, action) => {
                state.loadingAdmins = false
                state.error = action.payload
            })
            // Change User Role
            .addCase(changeUserRole.pending, (state) => {
                state.loadingUsuarios = true
                state.error = null
            })
            .addCase(changeUserRole.fulfilled, (state, action) => {
                state.loadingUsuarios = false
                const { username, role, updatedUser } = action.payload
                
                // Remover el usuario de todas las listas
                state.usuarios = state.usuarios.filter(user => user.username !== username)
                state.gestores = state.gestores.filter(gestor => gestor.username !== username)
                state.admins = state.admins.filter(admin => admin.username !== username)
                
                // Agregar el usuario a la lista correspondiente según su nuevo rol
                switch (role.toLowerCase()) {
                    case 'usuario':
                        state.usuarios.push(updatedUser)
                        break
                    case 'gestor':
                        state.gestores.push(updatedUser)
                        break
                    case 'administrador':
                        state.admins.push(updatedUser)
                        break
                }
            })
            .addCase(changeUserRole.rejected, (state, action) => {
                state.loadingUsuarios = false
                state.error = action.payload
            })
    }
})

export default accountSlice.reducer
