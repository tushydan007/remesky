import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "@/store";
import type {
  Booking,
  BookingCreatePayload,
  BookingUpdatePayload,
  BookedDate,
  DashboardStats,
  EventTypeChoice,
  PaginatedResponse,
} from "@/types";

export const bookingApi = createApi({
  reducerPath: "bookingApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api/bookings/",
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token;
      if (token) {
        headers.set("Authorization", `Token ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Booking", "Calendar", "Stats"],
  endpoints: (builder) => ({
    getBookings: builder.query<
      PaginatedResponse<Booking>,
      { page?: number; status?: string; search?: string }
    >({
      query: ({ page = 1, status, search }) => {
        const params = new URLSearchParams({ page: String(page) });
        if (status) params.set("status", status);
        if (search) params.set("search", search);
        return `?${params.toString()}`;
      },
      providesTags: ["Booking"],
    }),

    getBooking: builder.query<Booking, string>({
      query: (id) => `${id}/`,
      providesTags: (_result, _error, id) => [{ type: "Booking", id }],
    }),

    createBooking: builder.mutation<Booking, BookingCreatePayload>({
      query: (body) => ({
        url: "",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Booking", "Calendar", "Stats"],
    }),

    updateBooking: builder.mutation<
      Booking,
      { id: string; data: BookingUpdatePayload }
    >({
      query: ({ id, data }) => ({
        url: `${id}/`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Booking", id },
        "Booking",
        "Stats",
      ],
    }),

    deleteBooking: builder.mutation<void, string>({
      query: (id) => ({
        url: `${id}/`,
        method: "DELETE",
      }),
      invalidatesTags: ["Booking", "Calendar", "Stats"],
    }),

    getCalendar: builder.query<BookedDate[], void>({
      query: () => "calendar/",
      providesTags: ["Calendar"],
    }),

    getEventTypes: builder.query<EventTypeChoice[], void>({
      query: () => "event-types/",
    }),

    getDashboardStats: builder.query<DashboardStats, void>({
      query: () => "dashboard-stats/",
      providesTags: ["Stats"],
    }),
  }),
});

export const {
  useGetBookingsQuery,
  useGetBookingQuery,
  useCreateBookingMutation,
  useUpdateBookingMutation,
  useDeleteBookingMutation,
  useGetCalendarQuery,
  useGetEventTypesQuery,
  useGetDashboardStatsQuery,
} = bookingApi;
