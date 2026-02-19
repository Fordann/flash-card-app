import { useRef, useState } from 'react';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  CircularProgress,
} from '@mui/material';
import { UploadFile as UploadFileIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useUploadPdfMutation } from '../store/api';
import { ROUTES } from '../config/routes';

const ImportPdfModal = () => {
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const [uploadPdf, { isLoading }] = useUploadPdfMutation();

  const handleOpen = () => setOpen(true);

  const handleClose = () => {
    setOpen(false);
    setFile(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] ?? null;
    setFile(selected);
  };

  const handleImport = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    try {
      const pdf = await uploadPdf(formData).unwrap();
      handleClose();
      navigate(ROUTES.PDF_VIEWER(pdf.id));
    } catch (error) {
      console.error('Failed to upload PDF:', error);
    }
  };

  return (
    <>
      <Button variant="contained" startIcon={<UploadFileIcon />} onClick={handleOpen}>
        Import PDF
      </Button>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>Import a PDF</DialogTitle>
        <DialogContent>
          <input
            ref={inputRef}
            type="file"
            accept=".pdf"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
          <Box
            onClick={() => inputRef.current?.click()}
            sx={{
              mt: 1,
              border: '2px dashed',
              borderColor: 'divider',
              borderRadius: 2,
              p: 4,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 1,
              cursor: 'pointer',
              '&:hover': { borderColor: 'primary.main', bgcolor: 'action.hover' },
            }}
          >
            <UploadFileIcon sx={{ fontSize: 48, color: 'text.secondary' }} />
            {file ? (
              <Typography variant="body1" fontWeight={500}>
                {file.name}
              </Typography>
            ) : (
              <Typography variant="body2" color="text.secondary">
                Click to select a PDF file
              </Typography>
            )}
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleClose} color="inherit">
            Cancel
          </Button>
          <Button
            onClick={handleImport}
            variant="contained"
            disabled={!file || isLoading}
            startIcon={isLoading ? <CircularProgress size={16} color="inherit" /> : null}
          >
            {isLoading ? 'Uploading...' : 'Import'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ImportPdfModal;
