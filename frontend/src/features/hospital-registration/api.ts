import { jsonBody, request } from "../../shared/api/client";

export type HospitalCreate = { name: string; city: string; phone: string };
export type HospitalRegistered = { id: number; hospital_id: string; name: string };
export type StaffCredentials = { email: string; password: string };

export const registerHospital = (data: HospitalCreate, staff: StaffCredentials) =>
  request<HospitalRegistered>("/hospitals/register", { method: "POST", ...jsonBody({ ...data, ...staff }) });
