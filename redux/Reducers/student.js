import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const registerStudent = createAsyncThunk(
  'student/register',
  async ({ userId, password }, thunkAPI) => {
    try {
      const response = await fetch('http://10.0.2.2:5000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, password }),
      });
      const data = await response.json();

      if (!response.ok) throw new Error(data.error || 'Registration failed');
      return data.student;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  },
);
export const loginStudent = createAsyncThunk(
  'student/login',
  async ({ userId, password }, thunkAPI) => {
    try {
      const response = await fetch('http://10.0.2.2:5000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, password }),
      });
      const data = await response.json();

      if (!response.ok) throw new Error(data.error || 'Login failed');
      return data.student;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

const studentSlice = createSlice({
  name: 'student',
  initialState: {
    details: null,
    loading: false,
    error: null,
  },
  reducers: {
    logout: state => {
      state.details = null;
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(registerStudent.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerStudent.fulfilled, (state, action) => {
        state.loading = false;
        state.details = action.payload;
      })
      .addCase(registerStudent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
    builder
      .addCase(loginStudent.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginStudent.fulfilled, (state, action) => {
        state.loading = false;
        state.details = action.payload;
      })
      .addCase(loginStudent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout } = studentSlice.actions;
export default studentSlice.reducer;