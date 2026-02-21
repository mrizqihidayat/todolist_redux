import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosApi from '../api/axiosApi';

export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
  const response = await axiosApi.get('?_limit=10'); 
  return response.data;
});

export const addTodo = createAsyncThunk('todos/addTodo', async (title, { rejectWithValue }) => {
  if (!title.trim()) return rejectWithValue("Todo tidak boleh kosong!");
  const response = await axiosApi.post('', {
    title,
    completed: false,
    userId: 1,
  });
  return response.data;
});

export const toggleTodo = createAsyncThunk('todos/toggleTodo', async (todo) => {
  const response = await axiosApi.patch(`/${todo.id}`, {
    completed: !todo.completed,
  });
  return { ...todo, completed: !todo.completed }; 
});

export const deleteTodo = createAsyncThunk('todos/deleteTodo', async (id) => {
  await axiosApi.delete(`/${id}`);
  return id;
});

const todoSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => { state.loading = true; })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addTodo.fulfilled, (state, action) => {
        const newItem = { ...action.payload, id: Date.now() };
        state.items.unshift(newItem); 
      })
      .addCase(toggleTodo.fulfilled, (state, action) => {
        const index = state.items.findIndex(t => t.id === action.payload.id);
        if (index !== -1) {
          state.items[index].completed = action.payload.completed;
        }
      })
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.items = state.items.filter(t => t.id !== action.payload);
      });
  },
});

export default todoSlice.reducer;