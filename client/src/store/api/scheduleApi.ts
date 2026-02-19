import { apiSlice } from "./apiSlice";

export interface ScheduleEvent {
  title: string;
  start: string;
  end: string;
  date: string;
}

export interface ScheduleRecord {
  id: string;
  url: string;
}

export const scheduleApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getSchedule: builder.query<ScheduleRecord | null, void>({
      query: () => "/schedule/",
      providesTags: ["Schedule"],
    }),
    getWeekEvents: builder.query<ScheduleEvent[], string>({
      query: (weekStart) => `/schedule/week?week_start=${weekStart}`,
      providesTags: ["Schedule"],
    }),
    importSchedule: builder.mutation<ScheduleRecord, { url: string }>({
      query: (body) => ({
        url: "/schedule/import",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Schedule"],
    }),
  }),
});

export const {
  useGetScheduleQuery,
  useGetWeekEventsQuery,
  useImportScheduleMutation,
} = scheduleApi;
