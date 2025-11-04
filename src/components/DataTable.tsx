'use client';
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Table, TableHead, TableRow, TableCell, TableBody, TextField, TablePagination, Button
} from '@mui/material';
import Papa from "papaparse";
import { saveAs } from "file-saver";
import { setSearch, setSort, setRows } from '../store/tableSlice';
import ColumnManager from './ColumnManager';
import RowEditor from './RowEditor';

export default function DataTable() {
  const { columns, rows, search, sortField, sortOrder } = useSelector((state: any) => state.table);
  const dispatch = useDispatch();

  // Add/Edit Row modal logic
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingRow, setEditingRow] = useState<Record<string, any> | null>(null);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const handleAddRow = () => {
    setEditingRow(null);
    setEditingIndex(null);
    setEditorOpen(true);
  };

  const handleEditRow = (row: any, idx: number) => {
    setEditingRow(row);
    setEditingIndex(idx);
    setEditorOpen(true);
  };

  const handleDeleteRow = (idx: number) => {
    const newRows = [...rows];
    newRows.splice(idx, 1);
    dispatch(setRows(newRows));
  };

  // Search filter
  const filteredRows = Array.isArray(rows) && Array.isArray(columns)
    ? rows.filter((row: any) =>
        columns
          .filter((col: any) => col.visible)
          .some((visibleCol: any) =>
            String(row[visibleCol.field] ?? '').toLowerCase().includes(search.toLowerCase())
          )
      )
    : [];

  // Sorting
  const sortedRows = sortField
    ? filteredRows.slice().sort((a: any, b: any) => {
        if (sortOrder === 'asc') {
          return String(a[sortField]).localeCompare(String(b[sortField]));
        } else {
          return String(b[sortField]).localeCompare(String(a[sortField]));
        }
      })
    : filteredRows;

  // Pagination
  const [page, setPage] = useState(0);
  const rowsPerPage = 10;
  const handleChangePage = (event: unknown, newPage: number) => setPage(newPage);

  // Column Manager Modal
  const [isModalOpen, setModalOpen] = useState(false);

  // CSV Import/Export (TypeScript-safe for PapaParse)
  const handleImportCSV = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      Papa.parse(file, {
        header: true,
        complete: (results: any) => {
          dispatch(setRows(results.data));
        }
      });
    }
  };

  const handleExportCSV = () => {
    const csv = Papa.unparse(rows);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "data-table.csv");
  };

  return (
    <>
      <Button variant="outlined" onClick={() => setModalOpen(true)} style={{ marginBottom: 16 }}>
        Manage Columns
      </Button>
      <ColumnManager open={isModalOpen} onClose={() => setModalOpen(false)} />

      <Button variant="contained" color="primary" onClick={handleAddRow} style={{ margin: 8 }}>
        Add Row
      </Button>

      <Button variant="outlined" component="label" style={{ marginRight: 8 }}>
        Import CSV
        <input type="file" accept=".csv" hidden onChange={handleImportCSV} />
      </Button>
      <Button variant="contained" onClick={handleExportCSV} style={{ marginRight: 8 }}>
        Export CSV
      </Button>

      <TextField
        label="Search"
        value={search}
        onChange={e => dispatch(setSearch(e.target.value))}
        style={{ marginBottom: 16, marginLeft: 16 }}
      />
      <Table>
        <TableHead>
          <TableRow>
            {columns && columns.filter((col: any) => col.visible).map((col: any) => (
              <TableCell
                key={col.field}
                style={{ cursor: 'pointer' }}
                onClick={() => dispatch(setSort({ field: col.field }))}
              >
                {col.label}
                {sortField === col.field ? (sortOrder === 'asc' ? ' 🔼' : ' 🔽') : null}
              </TableCell>
            ))}
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {sortedRows
            .slice(page * rowsPerPage, (page + 1) * rowsPerPage)
            .map((row: any, idx: number) => (
            <TableRow key={idx}>
              {columns.filter((col: any) => col.visible).map((col: any) => (
                <TableCell key={col.field}>{row[col.field]}</TableCell>
              ))}
              <TableCell>
                <Button size="small" onClick={() => handleEditRow(row, idx)}>Edit</Button>
                <Button size="small" color="error" onClick={() => handleDeleteRow(idx)}>Delete</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <TablePagination
        component="div"
        count={sortedRows.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[10]}
      />

      <RowEditor
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        editRow={editingRow}
        editIndex={editingIndex}
      />
    </>
  );
}
