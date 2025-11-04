import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Column {
  field: string;
  label: string;
  visible: boolean;
}

interface TableState {
  columns: Column[];
  rows: Array<Record<string, any>>;
  search: string;
  sortField: string;
  sortOrder: 'asc' | 'desc';
}

const initialState: TableState = {
  columns: [
    { field: 'name', label: 'Name', visible: true },
    { field: 'email', label: 'Email', visible: true },
    { field: 'age', label: 'Age', visible: true },
    { field: 'role', label: 'Role', visible: true },
  ],
  rows: [
    { name: 'Alice', email: 'alice@example.com', age: 25, role: 'Admin' },
    { name: 'Bob', email: 'bob@example.com', age: 30, role: 'User' },
  ],
  search: '',
  sortField: '',
  sortOrder: 'asc',
};

const tableSlice = createSlice({
  name: 'table',
  initialState,
  reducers: {
    setRows(state, action: PayloadAction<Array<Record<string, any>>>) {
      state.rows = action.payload;
    },
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    setSort(state, action: PayloadAction<{ field: string }>) {
      if (state.sortField === action.payload.field) {
        state.sortOrder = state.sortOrder === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortField = action.payload.field;
        state.sortOrder = 'asc';
      }
    },
    toggleColumn(state, action: PayloadAction<string>) {
      const column = state.columns.find(col => col.field === action.payload);
      if (column) column.visible = !column.visible;
    },
    addColumn(state, action: PayloadAction<{ field: string; label: string }>) {
      state.columns.push({ ...action.payload, visible: true });
    }
  },
});

export const { setRows, setSearch, setSort, toggleColumn, addColumn } = tableSlice.actions;
export default tableSlice.reducer;
