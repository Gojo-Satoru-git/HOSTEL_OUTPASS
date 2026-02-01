// src/redux/rcSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Async thunk for RC login
export const rcLogin = createAsyncThunk(
  'rc/login',
  async ({ userid, password }, { rejectWithValue }) => {
    try {
      const response = await axios.post('http://localhost:5000/api/rc/login', {
        userid,
        password,
      });
      return response.data; // returns RC details + token
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Login failed');
    }
  },
);

// Async thunk for fetching outpass requests (pending approval)
export const fetchRequests = createAsyncThunk(
  'rc/fetchRequests',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get('http://localhost:5000/api/rc/requests');
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Fetching failed');
    }
  },
);

const rcSlice = createSlice({
  name: 'rc',
  initialState: {
    rcInfo: null,
    token: null,
    requests: [],
    loading: false,
    error: null,
  },
  reducers: {
    rcLogout: state => {
      state.rcInfo = null;
      state.token = null;
      state.requests = [];
    },
  },
  extraReducers: builder => {
    builder
      .addCase(rcLogin.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(rcLogin.fulfilled, (state, action) => {
        state.loading = false;
        state.rcInfo = action.payload.rc;
        state.token = action.payload.token;
      })
      .addCase(rcLogin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
    builder
      .addCase(fetchRequests.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRequests.fulfilled, (state, action) => {
        state.loading = false;
        state.requests = action.payload;
      })
      .addCase(fetchRequests.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { rcLogout } = rcSlice.actions;
export default rcSlice.reducer;
