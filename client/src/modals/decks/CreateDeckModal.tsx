import { useState } from 'react';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Stack,
  CircularProgress,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { useCreateDeckFromPromptMutation } from '../../store/api';

interface CreateDeckModalProps {
  onSuccess?: () => void;
}

const CreateDeckModal = ({ onSuccess }: CreateDeckModalProps) => {
  const [open, setOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [currentKnowledge, setCurrentKnowledge] = useState('');
  const [objectiveLevel, setObjectiveLevel] = useState('');
  const [createDeck, { isLoading }] = useCreateDeckFromPromptMutation();

  const handleOpen = () => setOpen(true);

  const handleClose = () => {
    setOpen(false);
    setPrompt('');
    setCurrentKnowledge('');
    setObjectiveLevel('');
  };

  const handleSubmit = async () => {
    if (!prompt.trim()) return;

    try {
      await createDeck({ prompt, currentKnowledge, objectiveLevel: objectiveLevel }).unwrap();
      handleClose();
      onSuccess?.();
    } catch (error) {
      console.error('Failed to create deck:', error);
    }
  };

  const isValid = prompt.trim() !== '' && currentKnowledge.trim() !== '' && objectiveLevel.trim() !== '';

  return (
    <>
      <Button variant="contained" color="primary" startIcon={<AddIcon />} onClick={handleOpen}>
        New Deck
      </Button>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>Create a new deck</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="What you want to learn"
              placeholder="Dates and places from Harry Potter"
              fullWidth
              multiline
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            <TextField
              label="Your current knowledge level"
              placeholder="I have read the first book"
              fullWidth
              multiline
              rows={3}
              value={currentKnowledge}
              onChange={(e) => setCurrentKnowledge(e.target.value)}
            />
            <TextField
              label="Your dream level"
              placeholder="I want to know cool anecdotes to discuss with friends"
              fullWidth
              multiline
              rows={3}
              value={objectiveLevel}
              onChange={(e) => setObjectiveLevel(e.target.value)}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleClose} color="inherit">
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            color="primary"
            disabled={!isValid || isLoading}
            startIcon={isLoading ? <CircularProgress size={16} color="inherit" /> : null}
          >
            {isLoading ? 'Creating...' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default CreateDeckModal;
