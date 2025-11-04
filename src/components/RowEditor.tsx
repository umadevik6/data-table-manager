import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Dialog, DialogTitle, DialogContent, TextField, Button, DialogActions } from "@mui/material";
import { setRows } from "../store/tableSlice";

interface RowEditorProps {
  open: boolean;
  onClose: () => void;
  editRow: Record<string, any> | null;
  editIndex: number | null;
}

export default function RowEditor({ open, onClose, editRow, editIndex }: RowEditorProps) {
  const columns = useSelector((state: any) => state.table.columns);
  const rows = useSelector((state: any) => state.table.rows);
  const dispatch = useDispatch();

  const [form, setForm] = React.useState<Record<string, any>>({});

  React.useEffect(() => {
    setForm(editRow || {});
  }, [editRow, open]);

  const handleChange = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    let newRows = [...rows];
    if (editIndex !== null) {
      newRows[editIndex] = form;
    } else {
      newRows.push(form);
    }
    dispatch(setRows(newRows));
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{editIndex !== null ? "Edit Row" : "Add Row"}</DialogTitle>
      <DialogContent>
        {columns.filter((col: any) => col.visible).map((col: any) => (
          <TextField
            key={col.field}
            margin="dense"
            label={col.label}
            fullWidth
            value={form[col.field] ?? ""}
            onChange={e => handleChange(col.field, e.target.value)}
          />
        ))}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained">{editIndex !== null ? "Save" : "Add"}</Button>
      </DialogActions>
    </Dialog>
  );
}
