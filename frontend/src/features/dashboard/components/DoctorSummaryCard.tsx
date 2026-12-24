import { DoctorSummary } from "../api";
export default function DoctorSummaryCard({doctor,selected,onSelect}:{doctor:DoctorSummary;selected:boolean;onSelect:()=>void}){return <button onClick={onSelect} aria-pressed={selected}><strong>{doctor.doctor_name}</strong><span>Booked: {doctor.booked}</span><span>Done: {doctor.done}</span><span>Remaining: {doctor.remaining}</span></button>;}
