import { useState } from 'react';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Stack,
} from '@mui/material';
import { useCreateCardFromContentMutation } from '../../store/api';

interface NoteContent {
  front: string;
  back: string;
}

interface CreateCardModalProps {
  deckId?: string;
  onSuccess?: () => void;
}

const CreateCardModal = ({ deckId = "d7fc78f0-224e-4d9c-9294-10c3d59601b5", onSuccess }: CreateCardModalProps) => {
  const [open, setOpen] = useState(false);
  const [content, setContent] = useState<NoteContent>({ front: '', back: '' });
  const [createCard, { isLoading }] = useCreateCardFromContentMutation();

  const handleOpen = () => setOpen(true);

  const handleClose = () => {
    setOpen(false);
    setContent({ front: '', back: '' });
  };

  const handleSubmit = async () => {
    if (!content.front || !content.back) return;

    try {
      await createCard({ content, deck_id: deckId }).unwrap();
      handleClose();
      onSuccess?.();
    } catch (error) {
      console.error('Failed to create card:', error);
    }
  };

  const isValid = content.front.trim() !== '' && content.back.trim() !== '';

  return (
    <>
      <Button variant="contained" onClick={handleOpen}>
        New Card
      </Button>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>Create a new flashcard</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Front"
              placeholder="Word or question"
              fullWidth
              autoFocus
              value={content.front}
              onChange={(e) => setContent({ ...content, front: e.target.value })}
            />
            <TextField
              label="Back"
              placeholder="Translation or answer"
              fullWidth
              multiline
              rows={2}
              value={content.back}
              onChange={(e) => setContent({ ...content, back: e.target.value })}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            disabled={!isValid || isLoading}
          >
            {isLoading ? 'Creating...' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default CreateCardModal;