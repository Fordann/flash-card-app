import { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  IconButton,
  Paper,
  CircularProgress,
} from '@mui/material';
import {
  CalendarMonth as CalendarIcon,
  ChevronLeft,
  ChevronRight,
} from '@mui/icons-material';
import {
  useGetScheduleQuery,
  useGetWeekEventsQuery,
  useImportScheduleMutation,
} from '../store/api/scheduleApi';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const getMonday = (d: Date): Date => {
  const date = new Date(d);
  const day = date.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  date.setDate(date.getDate() + diff);
  date.setHours(0, 0, 0, 0);
  return date;
};

const addDays = (d: Date, n: number): Date => {
  const date = new Date(d);
  date.setDate(date.getDate() + n);
  return date;
};

const toDateString = (d: Date): string => d.toISOString().split('T')[0];

const formatWeekRange = (monday: Date): string => {
  const saturday = addDays(monday, 5);
  return `${monday.getDate()} – ${saturday.getDate()} ${saturday.toLocaleString('en-GB', { month: 'long', year: 'numeric' })}`;
};

const Schedule = () => {
  const [url, setUrl] = useState('');
  const [weekStart, setWeekStart] = useState<Date>(getMonday(new Date()));

  const { data: schedule, isLoading: scheduleLoading } = useGetScheduleQuery();
  const { data: weekEvents = [], isFetching: weekFetching } = useGetWeekEventsQuery(
    toDateString(weekStart),
    { skip: !schedule }
  );
  const [importSchedule, { isLoading: importing, error: importError }] = useImportScheduleMutation();

  const handleImport = async () => {
    if (!url.trim()) return;
    await importSchedule({ url: url.trim() });
  };

  if (scheduleLoading) {
    return (
      <Box sx={{ p: 3, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!schedule) {
    return (
      <Box sx={{ p: 3, height: '100%' }}>
        <Typography variant="h4">Schedule</Typography>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: 'calc(100vh - 120px)',
            gap: 2,
          }}
        >
          <CalendarIcon sx={{ fontSize: 64, color: 'text.disabled' }} />
          <Typography variant="h6" color="text.secondary">
            No schedule imported yet
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, width: 420 }}>
            <TextField
              size="small"
              fullWidth
              placeholder="ADE or Google Calendar link (.ics)"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleImport()}
              error={!!importError}
              helperText={importError ? 'Failed to fetch schedule' : ''}
            />
            <Button variant="contained" onClick={handleImport} disabled={importing}>
              {importing ? '...' : 'Import'}
            </Button>
          </Box>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
        <Typography variant="h4" sx={{ flexGrow: 1 }}>Schedule</Typography>
        {weekFetching && <CircularProgress size={20} />}
        <IconButton onClick={() => setWeekStart(addDays(weekStart, -7))}>
          <ChevronLeft />
        </IconButton>
        <Typography variant="body1" sx={{ minWidth: 200, textAlign: 'center' }}>
          {formatWeekRange(weekStart)}
        </Typography>
        <IconButton onClick={() => setWeekStart(addDays(weekStart, 7))}>
          <ChevronRight />
        </IconButton>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 1, flexGrow: 1 }}>
        {DAYS.map((dayName, i) => {
          const day = addDays(weekStart, i);
          const dayStr = toDateString(day);
          const dayEvents = weekEvents
            .filter((e) => e.date === dayStr)
            .sort((a, b) => a.start.localeCompare(b.start));

          return (
            <Box key={dayName}>
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 600,
                  color: 'text.secondary',
                  textTransform: 'uppercase',
                  display: 'block',
                  mb: 1,
                }}
              >
                {dayName} {day.getDate()}
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                {dayEvents.length === 0 ? (
                  <Typography variant="caption" color="text.disabled">—</Typography>
                ) : (
                  dayEvents.map((event, idx) => (
                    <Paper
                      key={idx}
                      elevation={0}
                      sx={{ p: 1, bgcolor: 'primary.main', borderRadius: 1 }}
                    >
                      <Typography variant="caption" sx={{ fontWeight: 600, color: 'primary.contrastText', display: 'block' }}>
                        {event.start} – {event.end}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'primary.contrastText' }}>
                        {event.title}
                      </Typography>
                    </Paper>
                  ))
                )}
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default Schedule;
