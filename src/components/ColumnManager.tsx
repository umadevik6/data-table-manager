import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Dialog, DialogTitle, DialogContent, Checkbox, FormControlLabel, Button, TextField } from "@mui/material";
import { toggleColumn, addColumn } from "../store/tableSlice";

interface ColumnManagerProps {
  open: boolean;
  onClose: () => void;
}

export default function ColumnManager({ open, onClose }: ColumnManagerProps) {
  const columns = useSelector((state: any) => state.table.columns);
  const dispatch = useDispatch();
  const [field, setField] = React.useState("");
  const [label, setLabel] = React.useState("");

  const handleAddColumn = () => {
    if (field && label) {
      dispatch(addColumn({ field, label }));
      setField("");
      setLabel("");
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Manage Columns</DialogTitle>
      <DialogContent>
        {columns.map((col: any) => (
          <FormControlLabel
            key={col.field}
            control={
              <Checkbox
                checked={col.visible}
                onChange={() => dispatch(toggleColumn(col.field))}
              />
            }
            label={col.label}
          />
        ))}
        <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
          <TextField
            size="small"
            label="Field"
            value={field}
            onChange={e => setField(e.target.value)}
          />
          <TextField
            size="small"
            label="Label"
            value={label}
            onChange={e => setLabel(e.target.value)}
          />
          <Button
            onClick={handleAddColumn}
            variant="contained"
            size="small"
            disabled={field === "" || label === ""}
          >
            Add Column
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
