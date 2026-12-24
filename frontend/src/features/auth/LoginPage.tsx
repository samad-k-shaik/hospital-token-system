import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { errorMessage } from "../../shared/api/client";
import { saveAccessToken } from "../../shared/authSession";
import { saveHospitalId } from "../../shared/hospitalSession";
import { login } from "./api";
import { Alert, Button, FormField } from "../../shared/components";

export default function LoginPage() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [error,setError]=useState(""); const [busy,setBusy]=useState(false); const navigate=useNavigate();
  async function submit(event:FormEvent){event.preventDefault();setBusy(true);setError("");try{const result=await login(email,password);saveAccessToken(result.access_token);saveHospitalId(result.hospital_id);navigate("/hospital");}catch(caught){setError(errorMessage(caught,"Login failed. Check your email and password."));}finally{setBusy(false);}}
  return <main className="mx-auto flex min-h-[calc(100vh-90px)] max-w-[560px] items-start justify-center px-4 py-12 sm:px-6"><section className="flex w-full flex-col gap-6 rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8"><div><h1 className="font-display text-3xl font-bold">Staff login</h1><p className="mt-2 text-muted">Sign in with the staff account linked to your hospital.</p></div>{error&&<Alert tone="error">{error}</Alert>}<form className="flex flex-col gap-5" onSubmit={submit}><FormField label="Email" type="email" required value={email} onChange={e=>setEmail(e.target.value)} /><FormField label="Password" type="password" required value={password} onChange={e=>setPassword(e.target.value)} /><Button type="submit" disabled={busy}>{busy?"Signing in...":"Sign in"}</Button></form><p className="text-center text-sm text-muted">New hospital? <Link className="font-semibold text-brand hover:underline" to="/register">Register your hospital</Link></p></section></main>;
}
