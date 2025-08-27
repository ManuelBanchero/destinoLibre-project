import { createRoot } from 'react-dom/client'
import { store, persistor } from './components/Redux/store.js'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'

import './index.css'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
    <Provider store={store}>
    <PersistGate loading={<h1>Cargando...</h1>} persistor={persistor}>
      <App />
    </PersistGate>
  </Provider>
)
