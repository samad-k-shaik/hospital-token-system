import { request } from "../../shared/api/client";
export type PublicHospital={id:number;name:string;city:string};
export type PublicDoctor={id:number;name:string;department:string;available_from:string;available_to:string;booking_open:boolean;tokens_left:number;closed_reason:string|null};
export type BookingCreate={doctor_id:number;patient_name:string;phone:string;age:number};
export type BookingResult={token_number:number;hospital_name:string;doctor_name:string;token_date:string};
export const listHospitals=()=>request<PublicHospital[]>("/public/hospitals");
export const listDoctors=(id:number)=>request<PublicDoctor[]>(`/public/hospitals/${id}/doctors`);
export const bookToken=(data:BookingCreate)=>request<BookingResult>("/public/tokens",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
