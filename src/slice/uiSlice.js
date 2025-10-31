// src/slice/uiSlice.js
import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  sidebarShow: true,
  theme: 'light',
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setUiState: (state, action) => {
      return { ...state, ...action.payload }
    },
  },
})

export const { setUiState } = uiSlice.actions
export default uiSlice.reducer
