import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"

const baseURL = 'http://localhost:8080/api/v1'

export const getReviewsByAlojamientoId = createAsyncThunk('reviews/getReviewsByAlojamientoId', async ({alojamientoId, access_token}) => {
    const { data } = await axios.get(`${baseURL}/reviews/alojamiento/${alojamientoId}`, {
        headers: {
            Authorization: `Bearer ${access_token}`
        }
    })
    return data
})

export const getAverageRatingByAlojamientoId = createAsyncThunk('reviews/getAverageRatingByAlojamientoId', async ({alojamientoId, access_token}) => {
    const { data } = await axios.get(`${baseURL}/reviews/alojamiento/${alojamientoId}/promedio`, {
        headers: {
            Authorization: `Bearer ${access_token}`
        }
    })
    return data
})

export const getReviewsByUsername = createAsyncThunk('reviews/getReviewsByUsername', async ({username, access_token}) => {
    const { data } = await axios.get(`${baseURL}/reviews/usuario?username=${username}`, {
        headers: {
            Authorization: `Bearer ${access_token}`
        }
    })
    return data
})

export const createReview = createAsyncThunk('reviews/createReview', async ({username, alojamientoId, rating, comment, access_token}) => {
    const { data } = await axios.post(`${baseURL}/reviews?username=${username}&alojamientoId=${alojamientoId}`, 
        { rating, comment }, 
        {
            headers: {
                Authorization: `Bearer ${access_token}`
            }
        }
    )
    return data
})

export const updateReview = createAsyncThunk('reviews/updateReview', async ({reviewId, rating, comment, access_token}) => {
    const { data } = await axios.put(`${baseURL}/reviews/${reviewId}`, 
        { rating, comment }, 
        {
            headers: {
                Authorization: `Bearer ${access_token}`
            }
        }
    )
    return data
})

export const deleteReview = createAsyncThunk('reviews/deleteReview', async ({reviewId, access_token}) => {
    await axios.delete(`${baseURL}/reviews/${reviewId}`, {
        headers: {
            Authorization: `Bearer ${access_token}`
        }
    })
    return reviewId
})

const reviewSlice = createSlice({
    name: 'reviews',
    initialState: {
        reviews: [],
        currentReview: null,
        alojamientoReviews: [],
        userReviews: [],
        averageRating: 0,
        loading: false,
        error: null
    }, 
    reducers: {
        clearReviews: (state) => {
            state.reviews = []
            state.alojamientoReviews = []
            state.userReviews = []
            state.error = null
        },
        clearCurrentReview: (state) => {
            state.currentReview = null
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getReviewsByAlojamientoId.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(getReviewsByAlojamientoId.fulfilled, (state, action) => {
                state.loading = false
                state.alojamientoReviews = action.payload
            })
            .addCase(getReviewsByAlojamientoId.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
            .addCase(getAverageRatingByAlojamientoId.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(getAverageRatingByAlojamientoId.fulfilled, (state, action) => {
                state.loading = false
                state.averageRating = action.payload
            })
            .addCase(getAverageRatingByAlojamientoId.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
            .addCase(getReviewsByUsername.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(getReviewsByUsername.fulfilled, (state, action) => {
                state.loading = false
                state.userReviews = action.payload
            })
            .addCase(getReviewsByUsername.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
            .addCase(createReview.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(createReview.fulfilled, (state, action) => {
                state.loading = false
                state.reviews = [...state.reviews, action.payload]
                state.alojamientoReviews = [...state.alojamientoReviews, action.payload]
            })
            .addCase(createReview.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
            .addCase(updateReview.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(updateReview.fulfilled, (state, action) => {
                state.loading = false
                const updatedReview = action.payload
                
                // Actualizar en la lista general
                state.reviews = state.reviews.map(review => 
                    review.id === updatedReview.id ? updatedReview : review
                )
                
                // Actualizar en las reviews del alojamiento
                state.alojamientoReviews = state.alojamientoReviews.map(review => 
                    review.id === updatedReview.id ? updatedReview : review
                )
                
                // Actualizar en las reviews del usuario
                state.userReviews = state.userReviews.map(review => 
                    review.id === updatedReview.id ? updatedReview : review
                )
                
                // Actualizar current review si es el mismo
                if (state.currentReview && state.currentReview.id === updatedReview.id) {
                    state.currentReview = updatedReview
                }
            })
            .addCase(updateReview.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
            .addCase(deleteReview.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(deleteReview.fulfilled, (state, action) => {
                state.loading = false
                const deletedReviewId = action.payload
                
                // Remover de la lista general
                state.reviews = state.reviews.filter(review => review.id !== deletedReviewId)
                
                // Remover de las reviews del alojamiento
                state.alojamientoReviews = state.alojamientoReviews.filter(review => review.id !== deletedReviewId)
                
                // Remover de las reviews del usuario
                state.userReviews = state.userReviews.filter(review => review.id !== deletedReviewId)
                
                // Limpiar current review si es el que se eliminó
                if (state.currentReview && state.currentReview.id === deletedReviewId) {
                    state.currentReview = null
                }
            })
            .addCase(deleteReview.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
    }
})

export const { clearReviews, clearCurrentReview } = reviewSlice.actions

export default reviewSlice.reducer