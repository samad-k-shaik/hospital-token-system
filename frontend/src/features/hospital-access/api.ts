import { request } from "../../shared/api/client";
export type HospitalMe = { name: string; city: string };
export function getMyHospital(id: string): Promise<HospitalMe> {
  return request<HospitalMe>("/hospital/me", { hospital: true, headers: { "X-Hospital-ID": id } });
}
