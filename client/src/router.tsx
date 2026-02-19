import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ROUTES } from './config/routes';
import MainLayout from './layouts/MainLayout';
import DashBoard from './pages/DashBoard';
import DueToday from './pages/DueToday';
import NewCard from './pages/NewCard';
import Settings from './pages/Settings';
import Import from './pages/Import';
import Trash from './pages/Trash';
import FlashCards from './pages/Deck/FlashCards';
import Notes from './pages/Deck/Notes';
import NewDeck from './pages/Deck/NewDeck';
import NotFound from './pages/NotFound';
import Schedule from './pages/Schedule';
import PdfViewer from './pages/PdfViewer';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Navigate to={ROUTES.DUE_TODAY} replace />,
      },
      {
        path: ROUTES.DASHBOARD,
        element: <DashBoard />,
      },
      {
        path: ROUTES.DUE_TODAY,
        element: <DueToday />,
      },
      {
        path: ROUTES.NEW_CARD,
        element: <NewCard />,
      },
      {
        path: ROUTES.SETTINGS,
        element: <Settings />,
      },
      {
        path: ROUTES.DECK.FLASHCARDS,
        element: <FlashCards />,
      },
      {
        path: ROUTES.DECK.NOTES,
        element: <Notes />,
      },
      {
        path: ROUTES.DECK.NEW,
        element: <NewDeck />,
      },
      {
        path: ROUTES.IMPORT,
        element: <Import />,
      },
      {
        path: ROUTES.TRASH,
        element: <Trash />,
      },
      {
        path: ROUTES.SCHEDULE,
        element: <Schedule />,
      },
      {
        path: '/pdf/:id',
        element: <PdfViewer />,
      },
    ],
  },
]);
