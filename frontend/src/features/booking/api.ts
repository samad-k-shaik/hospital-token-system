import { jsonBody, request } from "../../shared/api/client";

export type PublicHospital = { id: number; name: string; city: string };
export type PublicDoctor = {
  id: number;
  name: string;
  department: string;
  available_from: string;
  available_to: string;
  booking_open: boolean;
  tokens_left: number;
  closed_reason: string | null;
};
export type BookingCreate = { doctor_id: number; patient_name: string; phone: string; age: number };
export type BookingResult = {
  token_id: number;
  token_number: number;
  hospital_name: string;
  doctor_name: string;
  token_date: string;
  cancellation_code: string;
};
export type CancelledToken = { id: number; token_number: number; status: "cancelled" };
/** What the patient types. Age stays text until it is sent. */
export type PatientForm = { patient_name: string; phone: string; age: string };

// Patient pages never send the Hospital ID, so none of these use { hospital: true }.
export const listHospitals = () => request<PublicHospital[]>("/public/hospitals");

export const listDoctors = (hospitalId: number) =>
  request<PublicDoctor[]>(`/public/hospitals/${hospitalId}/doctors`);

export const bookToken = (data: BookingCreate) =>
  request<BookingResult>("/public/tokens", { method: "POST", ...jsonBody(data) });

export const cancelToken = (tokenId: number, cancellationCode: string) =>
  request<CancelledToken>(`/public/tokens/${tokenId}/cancel`, {
    method: "POST",
    ...jsonBody({ cancellation_code: cancellationCode }),
  });
