import { configureStore } from '@reduxjs/toolkit'
import memberReducer from '../src/slice/memberSlice'
import uiReducer from '../src/slice/uiSlice'
import trainerReducer from '../src/slice/trainerSlice'
export const store = configureStore({
  reducer: {
    members: memberReducer,
    ui: uiReducer,
    trainers: trainerReducer,
  },
})

export default store
