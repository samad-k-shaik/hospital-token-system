import { FormEvent,useState } from "react";
import { useNavigate } from "react-router-dom";
import { errorMessage } from "../../shared/api/client";
import { saveAccessToken } from "../../shared/authSession";
import { saveHospitalId } from "../../shared/hospitalSession";
import { login } from "./api";
export default function LoginPage(){const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [error,setError]=useState("");const [busy,setBusy]=useState(false);const navigate=useNavigate();async function submit(e:FormEvent){e.preventDefault();setBusy(true);setError("");try{const result=await login(email,password);saveAccessToken(result.access_token);saveHospitalId(result.hospital_id);navigate("/hospital");}catch(e){setError(errorMessage(e,"Login failed. Check your email and password."));}finally{setBusy(false);}}return <main><h1>Staff login</h1><form onSubmit={submit}><label>Email<input type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Password<input type="password" required value={password} onChange={e=>setPassword(e.target.value)}/></label>{error&&<p role="alert">{error}</p>}<button disabled={busy}>{busy?"Signing in...":"Sign in"}</button></form></main>;}
