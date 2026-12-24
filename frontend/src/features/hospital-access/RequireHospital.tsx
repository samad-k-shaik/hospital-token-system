// Guards the staff pages: without a saved Hospital ID, go to "Open your hospital".
import { Navigate, Outlet } from "react-router-dom";
import { getHospitalId } from "../../shared/hospitalSession";

export default function RequireHospital() {
  return getHospitalId() ? <Outlet /> : <Navigate to="/hospital/open" replace />;
}
