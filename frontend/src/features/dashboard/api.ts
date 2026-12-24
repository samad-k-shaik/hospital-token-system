import { jsonBody, request } from "../../shared/api/client";

export type DoctorSummary = {
  doctor_id: number;
  doctor_name: string;
  booked: number;
  done: number;
  cancelled: number;
  remaining: number;
};
/** The parts of a doctor that the cards show beside the counts. */
export type DoctorInfo = {
  id: number;
  department: string;
  available_from: string;
  available_to: string;
  daily_token_limit: number;
  is_available: boolean;
};
export type TokenRow = {
  id: number;
  token_number: number;
  patient_name: string;
  phone: string;
  created_at: string;
  status: "booked" | "done" | "cancelled";
};
export type NewStatus = "done" | "cancelled";

export const getSummary = () => request<DoctorSummary[]>("/hospital/summary", { hospital: true });

export const getDoctors = () => request<DoctorInfo[]>("/hospital/doctors", { hospital: true });

export const getDoctorTokens = (doctorId: number) =>
  request<TokenRow[]>(`/hospital/doctors/${doctorId}/tokens`, { hospital: true });

export const updateToken = (id: number, status: NewStatus) =>
  request<TokenRow>(`/hospital/tokens/${id}`, { method: "PATCH", hospital: true, ...jsonBody({ status }) });
