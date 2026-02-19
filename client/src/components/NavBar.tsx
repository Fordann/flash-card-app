import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  TextField,
  InputAdornment,
  Typography,
} from '@mui/material';
import {
  Search as SearchIcon,
  TrendingUp as DashboardIcon,
  Inbox as InboxIcon,
  CheckBoxOutlineBlank as NewCardsIcon,
  Settings as SettingsIcon,
  Style as FlashcardsIcon,
  Description as NotesIcon,
  Add as AddIcon,
  Download as ImportIcon,
  Delete as TrashIcon,
  ChevronRight as ChevronRightIcon,
  CalendarMonth as ScheduleIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { ROUTES } from '../config/routes';

const drawerWidth = 280;

const NavBar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const mainMenuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: ROUTES.DASHBOARD },
    { text: 'Due today', icon: <InboxIcon />, path: ROUTES.DUE_TODAY },
    { text: 'New cards', icon: <NewCardsIcon />, path: ROUTES.NEW_CARD },
    { text: 'Schedule', icon: <ScheduleIcon />, path: ROUTES.SCHEDULE },
    { text: 'Settings', icon: <SettingsIcon />, path: ROUTES.SETTINGS },
  ];

  const deckItems = [
    { text: 'Flashcards', icon: <FlashcardsIcon />, path: ROUTES.DECK.FLASHCARDS, hasChevron: true },
    { text: 'Notes', icon: <NotesIcon />, path: ROUTES.DECK.NOTES, hasChevron: true },
    { text: 'New Deck', icon: <AddIcon />, path: ROUTES.DECK.NEW },
  ];

  const bottomItems = [
    { text: 'Import', icon: <ImportIcon />, path: ROUTES.IMPORT },
    { text: 'Trash', icon: <TrashIcon />, path: ROUTES.TRASH },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          bgcolor: 'background.paper',
          color: 'text.secondary',
          borderRight: 'none',
        },
      }}
    >
      <Box sx={{ overflow: 'auto', display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Search Bar */}
        <Box sx={{ p: 2 }}>
          <TextField
            placeholder="Search"
            size="small"
            fullWidth
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: 'text.disabled' }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                      ⌘ K
                    </Typography>
                  </InputAdornment>
                ),
                sx: {
                  bgcolor: 'action.hover',
                  borderRadius: '8px',
                  '& fieldset': { border: 'none' },
                  '& input': { color: 'text.secondary' },
                },
              },
            }}
          />
        </Box>

        {/* Main Menu Items */}
        <List sx={{ pt: 0 }}>
          {mainMenuItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                onClick={() => navigate(item.path)}
                sx={{
                  px: 2,
                  py: 1.5,
                  bgcolor: isActive(item.path) ? 'action.selected' : 'transparent',
                  '&:hover': {
                    bgcolor: 'action.hover',
                  },
                }}
              >
                <ListItemIcon sx={{ color: isActive(item.path) ? 'text.primary' : 'text.disabled', minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  slotProps={{
                    primary: {
                      sx: {
                        color: isActive(item.path) ? 'text.primary' : 'text.secondary',
                        fontWeight: isActive(item.path) ? 600 : 400,
                      },
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        {/* Decks Section */}
        <Box sx={{ mt: 2 }}>
          <Typography
            variant="overline"
            sx={{
              px: 2,
              color: 'text.disabled',
              fontWeight: 600,
              fontSize: '0.7rem',
              letterSpacing: '0.1em',
            }}
          >
            DECKS
          </Typography>
          <List sx={{ pt: 1 }}>
            {deckItems.map((item) => (
              <ListItem key={item.text} disablePadding>
                <ListItemButton
                  onClick={() => navigate(item.path)}
                  sx={{
                    px: 2,
                    py: 1.5,
                    bgcolor: isActive(item.path) ? 'action.selected' : 'transparent',
                    '&:hover': {
                      bgcolor: 'action.hover',
                    },
                  }}
                >
                  {item.hasChevron && (
                    <ChevronRightIcon sx={{ color: 'text.disabled', fontSize: '1.2rem', mr: 0.5 }} />
                  )}
                  <ListItemIcon sx={{ color: isActive(item.path) ? 'text.primary' : 'text.disabled', minWidth: 40 }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.text}
                    primaryTypographyProps={{
                      sx: {
                        color: isActive(item.path) ? 'text.primary' : 'text.secondary',
                        fontWeight: isActive(item.path) ? 600 : 400,
                      },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>

        {/* Spacer */}
        <Box sx={{ flexGrow: 1 }} />

        {/* Bottom Items */}
        <List sx={{ pb: 2 }}>
          {bottomItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                onClick={() => navigate(item.path)}
                sx={{
                  px: 2,
                  py: 1.5,
                  bgcolor: isActive(item.path) ? 'action.selected' : 'transparent',
                  '&:hover': {
                    bgcolor: 'action.hover',
                  },
                }}
              >
                <ListItemIcon sx={{ color: isActive(item.path) ? 'text.primary' : 'text.disabled', minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  slotProps={{
                    primary: {
                      sx: {
                        color: isActive(item.path) ? 'text.primary' : 'text.secondary',
                        fontWeight: isActive(item.path) ? 600 : 400,
                      },
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

export default NavBar;
