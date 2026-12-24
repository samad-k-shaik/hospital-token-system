// Guards the staff pages: without a saved Hospital ID, go to "Open your hospital".
import { Navigate, Outlet } from "react-router-dom";
import { getHospitalId } from "../../shared/hospitalSession";
import { getAccessToken } from "../../shared/authSession";

export default function RequireHospital() {
  return getAccessToken() && getHospitalId() ? <Outlet /> : <Navigate to="/login" replace />;
}
