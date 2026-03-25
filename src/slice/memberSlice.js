// src/slice/memberSlice.js
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import api from '../api/api'

// 🔹 Fetch all members
export const fetchMembers = createAsyncThunk(
  'members/fetchMembers',
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get('/admin/member')
      // console.log('res',JSON.stringify(res.data))
      return res.data.data // Only return array of members
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: 'Failed to fetch members' })
    }
  }
)

// 🔹 Add new member
export const addMember = createAsyncThunk(
  'members/addMember',
  async (memberData, { rejectWithValue }) => {
    try {
      const res = await api.post('/admin/member/add', memberData)
      console.log('response of add member',JSON.stringify(res.data))
      return res.data
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: 'Failed to add member' })
    }
  }
)

// 🔹 Update member
export const updateMember = createAsyncThunk(
  'members/updateMember',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/admin/member/update/${id}`, data)
      return res.data
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: 'Failed to update member' })
    }
  }
)

// 🔹 Delete member
export const deleteMember = createAsyncThunk(
  'members/deleteMember',
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.delete(`/admin/member/delete/${id}`)
      return { id, message: res.data.message }
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: 'Failed to delete member' })
    }
  }
)

const memberSlice = createSlice({
  name: 'members',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchMembers.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchMembers.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchMembers.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      // Add
      .addCase(addMember.fulfilled, (state, action) => {
        state.items.push(action.payload.user) // or resp.member based on API
      })

      // Update
      .addCase(updateMember.fulfilled, (state, action) => {
        const updated = action.payload.member
        state.items = state.items.map((m) => (m.id === updated.id ? updated : m))
      })

      // Delete
      .addCase(deleteMember.fulfilled, (state, action) => {
        state.items = state.items.filter((m) => m.id !== action.payload.id)
      })
  },
})

export default memberSlice.reducer
