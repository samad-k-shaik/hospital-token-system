// Route guard for staff pages.  Issue: FE-3 (#13)
// No Hospital ID in sessionStorage -> <Navigate to="/hospital/open" />, otherwise <Outlet />
export default function RequireHospital() {
  return <p>TODO: guard</p>;
}
