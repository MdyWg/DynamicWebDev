import {configureStore} from '@reduxjs/toolkit'
import showsReducer from './features/showsSlice'
import searchReducer from './features/searchSlice'

export const store = configureStore({
  reducer: {
    shows: showsReducer,
    search: searchReducer,
  },
})
