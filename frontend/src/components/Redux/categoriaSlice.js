import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

const baseURL = 'http://localhost:8080/api/v1';

export const getCategorias = createAsyncThunk(
  'categorias/getCategorias',
  async ({ token }) => {
    const { data } = await axios.get(`${baseURL}/categorias`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    });
    return data;
  }
);

export const getCategoriaById = createAsyncThunk(
  'categorias/getCategoriaById',
  async ({ categoriaId, token }) => {
    const { data } = await axios.get(`${baseURL}/categorias/${categoriaId}`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    });
    return data;
  }
);

export const createCategoria = createAsyncThunk(
  'categorias/createCategoria',
  async ({ nombre, token }) => {
    const { data } = await axios.post(`${baseURL}/categorias`, 
      { nombre },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      }
    );
    return data;
  }
);

export const updateCategoria = createAsyncThunk(
  'categorias/updateCategoria',
  async ({ categoriaId, nombre, token }) => {
    const { data } = await axios.put(`${baseURL}/categorias/${categoriaId}`, 
      { nombre },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      }
    );
    return data;
  }
);

export const deleteCategoria = createAsyncThunk(
  'categorias/deleteCategoria',
  async ({ categoriaId, token }) => {
    await axios.delete(`${baseURL}/categorias/${categoriaId}`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    });
    return categoriaId;
  }
);

const categoriaSlice = createSlice({
  name: 'categorias',
  initialState: {
    categorias: [],
    selectedCategoria: null,
    loading: false,
    error: null
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSelectedCategoria: (state) => {
      state.selectedCategoria = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Get all categorias
      .addCase(getCategorias.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCategorias.fulfilled, (state, action) => {
        state.loading = false;
        state.categorias = action.payload;
      })
      .addCase(getCategorias.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Get categoria by ID
      .addCase(getCategoriaById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCategoriaById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedCategoria = action.payload;
      })
      .addCase(getCategoriaById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Create categoria
      .addCase(createCategoria.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createCategoria.fulfilled, (state, action) => {
        state.loading = false;
        state.categorias.push(action.payload);
      })
      .addCase(createCategoria.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Update categoria
      .addCase(updateCategoria.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCategoria.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.categorias.findIndex(cat => cat.id === action.payload.id);
        if (index !== -1) {
          state.categorias[index] = action.payload;
        }
        if (state.selectedCategoria && state.selectedCategoria.id === action.payload.id) {
          state.selectedCategoria = action.payload;
        }
      })
      .addCase(updateCategoria.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Delete categoria
      .addCase(deleteCategoria.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteCategoria.fulfilled, (state, action) => {
        state.loading = false;
        state.categorias = state.categorias.filter(cat => cat.id !== action.payload);
        if (state.selectedCategoria && state.selectedCategoria.id === action.payload) {
          state.selectedCategoria = null;
        }
      })
      .addCase(deleteCategoria.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export const { clearError, clearSelectedCategoria } = categoriaSlice.actions;

export default categoriaSlice.reducer;