// Every page and its address.  Issue: FE-1 (#11)
//
// Wire this into src/App.tsx with react-router-dom (createBrowserRouter or <Routes>):
//
//   /                   features/home/HomePage
//   /register           features/hospital-registration/RegisterPage
//   /book               features/booking/BookingPage
//   /hospital/open      features/hospital-access/OpenHospitalPage
//   /hospital           features/dashboard/DashboardPage   inside RequireHospital + HospitalLayout
//   /hospital/doctors   features/doctors/DoctorsPage       inside RequireHospital + HospitalLayout
//
// Level 2: /login (L2-5) and /screen/:hospitalId (L2-6, the "now serving" TV screen)
