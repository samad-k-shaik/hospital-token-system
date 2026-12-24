// Page frame for the public pages: logo and app name, plus one helpful link or status.
import { Link, Outlet, useLocation } from "react-router-dom";
import BackendStatus from "../../features/home/BackendStatus";
import { Logo } from "../../shared/components";

export default function PublicLayout() {
  return (
    <>
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <Logo />
            <span className="font-display text-lg font-bold">Hospital Token System</span>
          </Link>
          <HeaderAside />
        </div>
      </header>
      <Outlet />
    </>
  );
}

function HeaderAside() {
  const { pathname } = useLocation();
  const link = "text-[15px] font-semibold text-brand underline hover:text-brand-dark";

  if (pathname === "/register") {
    return (
      <Link to="/hospital/open" className={link}>
        Already registered? Open with Hospital ID
      </Link>
    );
  }
  if (pathname === "/hospital/open") {
    return (
      <Link to="/register" className={link}>
        New hospital? Register
      </Link>
    );
  }
  return <BackendStatus />;
}
