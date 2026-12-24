import { jsonBody, request } from "../../shared/api/client";

export type HospitalCreate = { name: string; city: string; phone: string };
export type HospitalRegistered = { id: number; hospital_id: string; name: string };

export const registerHospital = (data: HospitalCreate) =>
  request<HospitalRegistered>("/hospitals", { method: "POST", ...jsonBody(data) });
