import { request } from "../../shared/api/client";

export type HospitalMe = { name: string; city: string };

/** Checks this ID, whatever ID is already saved. */
export const getMyHospital = (id: string) =>
  request<HospitalMe>("/hospital/me", { hospital: true, headers: { "X-Hospital-ID": id } });
