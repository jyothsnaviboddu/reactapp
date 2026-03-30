import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import { productsApi } from '../Services/Products'
import { recipesApi } from '../Services/Recipes'

export const store = configureStore({
  reducer: {
   
    [productsApi.reducerPath]: productsApi.reducer,
    [recipesApi.reducerPath]:recipesApi.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsApi.middleware,recipesApi.middleware),
})
setupListeners(store.dispatch)