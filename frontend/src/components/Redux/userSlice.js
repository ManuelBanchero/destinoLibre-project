import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"

const baseURL = 'http://localhost:8080/api/v1'

export const loginUser = createAsyncThunk('user/loginUser', async (userInfo) => {
    const { data } = await axios.post(`${baseURL}/auth/authenticate`, userInfo)
    return data
})

export const registerUser = createAsyncThunk('user/registerUser', async (userInfo) => {
    const { data } = await axios.post(`${baseURL}/auth/register`, userInfo)
    return data
})

export const verifyUser = createAsyncThunk(`${baseURL}/user/verifyUser`, async (_, { getState }) => {
    const { user } = getState().user
    if (user && user.access_token && !user.username) {
        const { data } = await axios.get('/auth/verify', {
            headers: {
                Authorization: `Bearer ${user.access_token}`
            }
        })
        return { ...data, access_token: user.access_token }
    }
    throw new Error('No token or user data already complete')
})

export const updateUserInfo = createAsyncThunk(
    'user/updateUserInfo',
    async ({ username, userData, token }) => {
        try {
            const { data } = await axios.put(
                `${baseURL}/usuarios/${username}`,
                userData,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    }
                }
            )
            return data
        } catch (error) {
            if (error.response && error.response.status === 409) {
                throw new Error(error.message)
            }
            throw error
        }
    }
)

const userSlice = createSlice({
    name: 'user',
    initialState: {
        user: null,
        loading: false,
        error: null
    }, 
    reducers: {
        logout: (state) => {
            state.user = null
            state.loading = false
            state.error = null
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false
                state.user = action.payload
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
            .addCase(registerUser.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.loading = false
                state.user = action.payload
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
            .addCase(verifyUser.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(verifyUser.fulfilled, (state, action) => {
                state.loading = false
                state.user = action.payload
            })
            .addCase(verifyUser.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
                // Si falla la verificación, limpiar el usuario (token inválido)
                state.user = null
            })
            .addCase(updateUserInfo.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(updateUserInfo.fulfilled, (state, action) => {
                state.loading = false
                state.user = { ...state.user, ...action.payload }
            })
            .addCase(updateUserInfo.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
    }
})

export const { logout } = userSlice.actions

export default userSlice.reducer