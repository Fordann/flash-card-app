import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Document, Page, pdfjs } from 'react-pdf';
import { Box, CircularProgress, IconButton, Typography } from '@mui/material';
import { Delete as DeleteIcon } from '@mui/icons-material';
import { useDeletePdfPageMutation } from '../store/api';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

const THUMBNAIL_WIDTH_PERCENT = 10;
const PAGE_WIDTH_PERCENT = 65;

const PdfViewer = () => {
  const { id } = useParams<{ id: string }>();
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [thumbnailWidth, setThumbnailWidth] = useState(
    Math.floor(window.innerWidth * THUMBNAIL_WIDTH_PERCENT / 100)
  );
  const [pageWidth, setPageWidth] = useState(
    Math.floor(window.innerWidth * PAGE_WIDTH_PERCENT / 100)
  );
  const [deletePage] = useDeletePdfPageMutation();
  const [cacheKey, setCacheKey] = useState(Date.now());

  useEffect(() => {
    const handleResize = () => {
      setThumbnailWidth(Math.floor(window.innerWidth * THUMBNAIL_WIDTH_PERCENT / 100));
      setPageWidth(Math.floor(window.innerWidth * PAGE_WIDTH_PERCENT / 100));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleDeletePage = async (page: number, e: React.MouseEvent) => {
    e.stopPropagation();
    await deletePage({ pdfId: id!, pageNumber: page });
    setCacheKey(Date.now());
    if (pageNumber > numPages - 1) setPageNumber(Math.max(1, numPages - 1));
  };

  const fileUrl = `${import.meta.env.VITE_API_URL}/pdfs/${id}/file?t=${cacheKey}`;

  return (
    <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {/* Main viewer */}
      <Box sx={{ flex: 1, overflowY: 'auto', display: 'flex', justifyContent: 'center', p: 3 }}>
        <Document file={fileUrl} loading={<CircularProgress />}>
          <Page pageNumber={pageNumber} width={pageWidth} />
        </Document>
      </Box>

      {/* Sidebar */}
      <Box
        sx={{
          width: thumbnailWidth + 32,
          flexShrink: 0,
          overflowY: 'auto',
          borderLeft: '1px solid',
          borderColor: 'divider',
          bgcolor: 'grey.100',
          py: 1,
        }}
      >
        <Document file={fileUrl} onLoadSuccess={({ numPages }) => setNumPages(numPages)}>
          {Array.from({ length: numPages }, (_, i) => i + 1).map((page) => (
            <Box
              key={page}
              onClick={() => setPageNumber(page)}
              sx={{
                position: 'relative',
                mx: 'auto',
                mb: 1,
                width: thumbnailWidth + 16,
                cursor: 'pointer',
                border: '2px solid',
                borderColor: page === pageNumber ? 'primary.main' : 'transparent',
                borderRadius: 1,
                overflow: 'hidden',
                '&:hover .delete-btn': { opacity: 1 },
              }}
            >
              <Page pageNumber={page} width={thumbnailWidth} renderTextLayer={false} renderAnnotationLayer={false} />
              <Typography variant="caption" display="block" textAlign="center" sx={{ py: 0.25 }}>
                {page}
              </Typography>
              <IconButton
                className="delete-btn"
                size="small"
                onClick={(e) => handleDeletePage(page, e)}
                sx={{
                  position: 'absolute',
                  top: 4,
                  right: 4,
                  opacity: 0,
                  transition: 'opacity 0.15s',
                  bgcolor: 'error.main',
                  color: 'white',
                  '&:hover': { bgcolor: 'error.dark' },
                  p: 0.25,
                }}
              >
                <DeleteIcon sx={{ fontSize: 14 }} />
              </IconButton>
            </Box>
          ))}
        </Document>
      </Box>
    </Box>
  );
};

export default PdfViewer;
