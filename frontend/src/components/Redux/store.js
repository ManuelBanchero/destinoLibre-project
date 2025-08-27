import { configureStore } from "@reduxjs/toolkit"
import { persistStore, persistReducer } from "redux-persist"
import storage from 'redux-persist/lib/storage'

import userReducer from './userSlice'
import reservaReducer from './reservaSlice'
import carritoReducer from './carritoSlice'
import reviewReducer from './reviewSlice'
import categoriaReducer from './categoriaSlice'
import accountReducer from './accountSlice'

const persistConfig = {
  key: 'user',
  storage,
  whitelist: ['user'],
  transforms: [
    {
      in: (inboundState) => {
        // Solo persiste el token del usuario
        if (inboundState && inboundState.user && inboundState.user.access_token) {
          return {
            ...inboundState,
            user: {
              access_token: inboundState.user.access_token
            }
          }
        }
        return inboundState
      },
      out: (outboundState) => outboundState
    }
  ]
}

const persistedUserReducer = persistReducer(persistConfig, userReducer)

export const store = configureStore({
  reducer: { 
    user: persistedUserReducer,
    reserva: reservaReducer,
    carrito: carritoReducer,
    reviews: reviewReducer,
    categorias: categoriaReducer,
    accounts: accountReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
})

export const persistor = persistStore(store)