import { request } from "../../shared/api/client";
export type LoginResult={access_token:string;token_type:string;hospital_id:string};
export const login=(email:string,password:string)=>request<LoginResult>("/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password})});
