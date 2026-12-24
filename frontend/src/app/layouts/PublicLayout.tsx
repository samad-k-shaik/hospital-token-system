// Page frame for public pages: logo and app name at the top.  Issue: FE-1 (#11)
import { Outlet } from "react-router-dom";

export default function PublicLayout() {
  return <><p>Hospital Token System</p><Outlet /></>;
}
