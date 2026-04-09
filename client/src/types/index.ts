export interface Booking {
  id: string;
  client_name: string;
  client_email: string;
  client_phone: string;
  event_type: EventTypeValue;
  event_type_display: string;
  event_date: string;
  event_end_date: string | null;
  event_time: string | null;
  event_location: string;
  event_description: string;
  expected_guests: number | null;
  budget: string;
  status: BookingStatus;
  status_display: string;
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

export interface BookingCreatePayload {
  client_name: string;
  client_email: string;
  client_phone: string;
  event_type: EventTypeValue;
  event_date: string;
  event_end_date?: string;
  event_time?: string;
  event_location: string;
  event_description?: string;
  expected_guests?: number;
  budget?: string;
}

export interface BookingUpdatePayload {
  status?: BookingStatus;
  admin_notes?: string;
}

export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

export type EventTypeValue =
  | "wedding"
  | "birthday"
  | "corporate"
  | "rally"
  | "concert"
  | "funeral"
  | "graduation"
  | "baby_shower"
  | "house_party"
  | "club_event"
  | "festival"
  | "charity"
  | "other";

export interface EventTypeChoice {
  value: EventTypeValue;
  label: string;
}

export interface BookedDate {
  event_date: string;
  event_end_date: string | null;
}

export interface DashboardStats {
  total_bookings: number;
  pending_bookings: number;
  confirmed_bookings: number;
  completed_bookings: number;
  cancelled_bookings: number;
  this_month_bookings: number;
  monthly_data: MonthlyDataPoint[];
  event_type_data: EventTypeDataPoint[];
}

export interface MonthlyDataPoint {
  month: string;
  count: number;
}

export interface EventTypeDataPoint {
  type: string;
  count: number;
}

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  is_staff: boolean;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface ApiError {
  detail?: string;
  [key: string]: string | string[] | undefined;
}
