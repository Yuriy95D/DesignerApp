import { useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button
} from '@mui/material';

interface SaveDesignDialogProps {
    open: boolean;
    onClose: () => void;
    onSave: (designName: string) => void;
}

const SaveDesignDialog = ({ open, onClose, onSave }: SaveDesignDialogProps) => {
    const [designName, setDesignName] = useState('');

    const handleSave = () => {
        if(designName.trim()) {
            onSave(designName);
            onClose();
        } 
    }

    return (
        <Dialog open={open} onClose={onClose}>
            <DialogTitle>Save Design</DialogTitle>
            <DialogContent>
                <TextField
                    autoFocus
                    margin="dense"
                    label="Design Name"
                    type="text"
                    fullWidth
                    variant="standard"
                    value={designName}
                    onChange={(e) => setDesignName(e.target.value)}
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