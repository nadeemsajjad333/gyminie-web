// src/slice/trainerSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import {
  getTrainerListApi,
  addTrainerApi,
  updateTrainerApi,
  deleteTrainerApi,
  getTrainerbyIdApi,
} from '../api/trainerApi'

// 🔹 Fetch all trainers
export const fetchTrainers = createAsyncThunk(
  'trainers/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getTrainerListApi()
      return response.data // Because your API response has { data, meta }
    } catch (err) {
      return rejectWithValue(err.message || 'Failed to fetch trainers')
    }
  }
)

// 🔹 Fetch trainer by ID
export const fetchTrainerById = createAsyncThunk(
  'trainers/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await getTrainerbyIdApi(id)
      return response.data
    } catch (err) {
      return rejectWithValue(err.message || 'Failed to fetch trainer')
    }
  }
)

// 🔹 Add a trainer
export const addTrainer = createAsyncThunk(
  'trainers/add',
  async (trainerData, { rejectWithValue }) => {
    try {
      const response = await addTrainerApi(trainerData)
      return response.user
    } catch (err) {
      return rejectWithValue(err.message || 'Failed to add trainer')
    }
  }
)

// 🔹 Update a trainer
export const updateTrainer = createAsyncThunk(
  'trainers/update',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await updateTrainerApi(id, data)
      return { id, data: response.trainer}
    } catch (err) {
      return rejectWithValue(err.message || 'Failed to update trainer')
    }
  }
)

// 🔹 Delete a trainer
export const deleteTrainer = createAsyncThunk(
  'trainers/delete',
  async (id, { rejectWithValue }) => {
    try {
      await deleteTrainerApi(id)
      return id
    } catch (err) {
      return rejectWithValue(err.message || 'Failed to delete trainer')
    }
  }
)

const trainerSlice = createSlice({
  name: 'trainers',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch all
      .addCase(fetchTrainers.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchTrainers.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload || []
      })
      .addCase(fetchTrainers.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      // Fetch by ID
      .addCase(fetchTrainerById.fulfilled, (state, action) => {
        state.selectedTrainer = action.payload
      })

      // Add
      .addCase(addTrainer.fulfilled, (state, action) => {
        state.items.push(action.payload)
      })

      // Update
      .addCase(updateTrainer.fulfilled, (state, action) => {
        const updatedTrainer = action.payload.data; // should return full trainer
        // const index = state.items.findIndex((t) => t.id === updatedTrainer.id);
        // if (index !== -1) {
        //   state.items[index] = updatedTrainer; // replace with updated one
        // }
        state.items = state.items.map((t) => (t.id === updatedTrainer.id ? updatedTrainer : t))
      })

      // Delete
      .addCase(deleteTrainer.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload)
      })
  },
})

export default trainerSlice.reducer
