import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/services/api";

const initialState = {
  loading: false,
  data: null,
  error: null,
};

export const addUserService = createAsyncThunk(
  "addUser/addUserService",
  async (user, { rejectWithValue }) => {
    try {
      const response = await api.post("QuanLyNguoiDung/ThemNguoiDung", user);
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const addUserSlice = createSlice({
  name: "addUser",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(addUserService.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(addUserService.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload;
    });
    builder.addCase(addUserService.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
  },
});

export default addUserSlice.reducer;
