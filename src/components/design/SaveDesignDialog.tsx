import { useState } from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  TextField,
} from '@mui/material';

interface SaveDesignDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (name: string) => void;
}

function SaveDesignDialog({ open, onClose, onSave }: SaveDesignDialogProps) {
  const [name, setName] = useState('');

  const handleSave = () => {
    if (name) {
      onSave(name);
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Save Design</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Please enter a name for your design.
        </DialogContentText>
        <TextField
          autoFocus
          margin="dense"
          id="name"
          label="Design Name"
          type="text"
          fullWidth
          variant="standard"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave}>Save</Button>
      </DialogActions>
    </Dialog>
  );
}

export default SaveDesignDialog;
