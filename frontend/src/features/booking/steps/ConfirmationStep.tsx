import { BookingResult } from "../api";
export default function ConfirmationStep({booking}:{booking:BookingResult}){return <section><h2>Booking confirmed</h2><p>Your token number</p><strong>{booking.token_number}</strong><p>{booking.doctor_name}</p><p>{booking.hospital_name}</p><p>{booking.token_date}</p></section>;}
