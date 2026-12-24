import { useState } from "react";
import { BookingResult, PublicDoctor, PublicHospital, bookToken } from "./api";
import ChooseDoctorStep from "./steps/ChooseDoctorStep";
import PatientDetailsStep from "./steps/PatientDetailsStep";
import ConfirmationStep from "./steps/ConfirmationStep";
export default function BookingPage(){const [step,setStep]=useState(1);const [hospital,setHospital]=useState<PublicHospital|null>(null);const [doctor,setDoctor]=useState<PublicDoctor|null>(null);const [booking,setBooking]=useState<BookingResult|null>(null);return <main><h1>Book a token</h1><p>Step {step} of 3</p>{step===1&&<ChooseDoctorStep onNext={(h,d)=>{setHospital(h);setDoctor(d);setStep(2);}}/>}{step===2&&doctor&&hospital&&<PatientDetailsStep doctor={doctor} onBooked={async data=>{setBooking(await bookToken(data));setStep(3);}} onBack={()=>setStep(1)}/>} {step===3&&booking&&<ConfirmationStep booking={booking}/>}</main>;}
