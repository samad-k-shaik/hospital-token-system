import { request } from "../../shared/api/client";

export type HospitalCreate = { name: string; city: string; phone: string };
export type HospitalRegistered = { id: number; hospital_id: string; name: string };

export function registerHospital(data: HospitalCreate): Promise<HospitalRegistered> {
  return request<HospitalRegistered>("/hospitals", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}
