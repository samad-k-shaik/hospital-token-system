import { createBrowserRouter } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout";
import HospitalLayout from "./layouts/HospitalLayout";
import HomePage from "../features/home/HomePage";
import RegisterPage from "../features/hospital-registration/RegisterPage";
import BookingPage from "../features/booking/BookingPage";
import OpenHospitalPage from "../features/hospital-access/OpenHospitalPage";
import RequireHospital from "../features/hospital-access/RequireHospital";
import DashboardPage from "../features/dashboard/DashboardPage";
import DoctorsPage from "../features/doctors/DoctorsPage";

export const router = createBrowserRouter([
  { element: <PublicLayout />, children: [
    { path: "/", element: <HomePage /> },
    { path: "/register", element: <RegisterPage /> },
    { path: "/book", element: <BookingPage /> },
    { path: "/hospital/open", element: <OpenHospitalPage /> },
  ] },
  { element: <RequireHospital />, children: [{ element: <HospitalLayout />, children: [
    { path: "/hospital", element: <DashboardPage /> },
    { path: "/hospital/doctors", element: <DoctorsPage /> },
  ] }] },
]);
