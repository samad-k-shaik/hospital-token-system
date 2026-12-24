import { request } from "../../shared/api/client";
export type Doctor = { id:number; name:string; department:string; available_from:string; available_to:string; daily_token_limit:number; is_available:boolean };
export type DoctorCreate = Omit<Doctor,"id"|"is_available">;
export type DoctorUpdate = Partial<Omit<Doctor,"id">>;
export const listDoctors = () => request<Doctor[]>("/hospital/doctors", { hospital:true });
export const addDoctor = (data: DoctorCreate) => request<Doctor>("/hospital/doctors", { method:"POST", hospital:true, headers:{"Content-Type":"application/json"}, body:JSON.stringify(data) });
export const updateDoctor = (id:number, data:DoctorUpdate) => request<Doctor>(`/hospital/doctors/${id}`, { method:"PATCH", hospital:true, headers:{"Content-Type":"application/json"}, body:JSON.stringify(data) });
