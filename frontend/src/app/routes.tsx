import { createBrowserRouter } from "react-router-dom";
import BookingPage from "../features/booking/BookingPage";
import DashboardPage from "../features/dashboard/DashboardPage";
import DoctorsPage from "../features/doctors/DoctorsPage";
import HomePage from "../features/home/HomePage";
import OpenHospitalPage from "../features/hospital-access/OpenHospitalPage";
import RequireHospital from "../features/hospital-access/RequireHospital";
import RegisterPage from "../features/hospital-registration/RegisterPage";
import HospitalLayout from "./layouts/HospitalLayout";
import PublicLayout from "./layouts/PublicLayout";
import NowServingPage from "../features/now-serving/NowServingPage";
import LoginPage from "../features/auth/LoginPage";

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/register", element: <RegisterPage /> },
      { path: "/hospital/open", element: <OpenHospitalPage /> },
      { path: "/login", element: <LoginPage /> },
      { path: "/screen/:hospitalId", element: <NowServingPage /> },
    ],
  },
  // Booking is made for phones, so it has its own small header instead of PublicLayout.
  { path: "/book", element: <BookingPage /> },
  {
    element: <RequireHospital />,
    children: [
      {
        element: <HospitalLayout />,
        children: [
          { path: "/hospital", element: <DashboardPage /> },
          { path: "/hospital/doctors", element: <DoctorsPage /> },
        ],
      },
    ],
  },
]);
