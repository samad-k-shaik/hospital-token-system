import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { clearHospitalId, getHospitalId } from "../../shared/hospitalSession";
import { useEffect, useState } from "react";
import { getMyHospital } from "../../features/hospital-access/api";
export default function HospitalLayout() { const [name,setName]=useState("Hospital"); const navigate=useNavigate(); useEffect(()=>{const id=getHospitalId(); if(id) getMyHospital(id).then(h=>setName(`${h.name}, ${h.city}`)).catch(()=>{});},[]); return <><header><strong>{name}</strong><nav><NavLink to="/hospital">Dashboard</NavLink> <NavLink to="/hospital/doctors">Doctors</NavLink> <button onClick={()=>{clearHospitalId();navigate("/hospital/open");}}>Exit</button></nav></header><Outlet /></>; }
