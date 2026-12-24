import { request } from "../../shared/api/client";
export type DoctorSummary={doctor_id:number;doctor_name:string;booked:number;done:number;remaining:number};
export type TokenRow={id:number;token_number:number;patient_name:string;phone:string;created_at:string;status:string};
export const getSummary=()=>request<DoctorSummary[]>("/hospital/summary",{hospital:true});
export const getDoctorTokens=(id:number)=>request<TokenRow[]>(`/hospital/doctors/${id}/tokens`,{hospital:true});
export const updateToken=(id:number,status:"done"|"cancelled")=>request<TokenRow>(`/hospital/tokens/${id}`,{method:"PATCH",hospital:true,headers:{"Content-Type":"application/json"},body:JSON.stringify({status})});
