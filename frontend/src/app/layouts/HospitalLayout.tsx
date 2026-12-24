// Page frame for staff pages: the hospital's name, the menu and Exit.
import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { getMyHospital, type HospitalMe } from "../../features/hospital-access/api";
import { ApiError } from "../../shared/api/client";
import { Button, Icon, Logo } from "../../shared/components";
import { clearHospitalId, getHospitalId } from "../../shared/hospitalSession";

export default function HospitalLayout() {
  const [hospital, setHospital] = useState<HospitalMe | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    const id = getHospitalId();
    if (!id) return;

    getMyHospital(id)
      .then((result) => {
        if (active) setHospital(result);
      })
      .catch((error: unknown) => {
        // The saved ID no longer works, so ask for it again.
        if (active && error instanceof ApiError && error.status === 401) {
          clearHospitalId();
          navigate("/hospital/open", { replace: true });
        }
      });

    return () => {
      active = false;
    };
  }, [navigate]);

  function exit() {
    clearHospitalId();
    navigate("/hospital/open");
  }

  return (
    <>
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <Logo />
            <div className="flex min-w-0 flex-col">
              <span className="font-display text-[17px] font-bold break-words">{hospital?.name ?? "Hospital"}</span>
              <span className="text-xs text-muted">{hospital?.city}</span>
            </div>
          </div>
          <nav aria-label="Hospital pages" className="order-last flex w-full gap-1 sm:order-none sm:mr-auto sm:w-auto">
            <NavLink to="/hospital" end className={navClass}>
              Dashboard
            </NavLink>
            <NavLink to="/hospital/doctors" className={navClass}>
              Doctors
            </NavLink>
          </nav>
          <Button variant="neutral" size="sm" onClick={exit}>
            <Icon name="exit" size={16} />
            Exit
          </Button>
        </div>
      </header>
      <Outlet />
    </>
  );
}

function navClass({ isActive }: { isActive: boolean }): string {
  return `rounded-lg px-3.5 py-2.5 text-[15px] ${
    isActive ? "bg-brand-soft font-semibold text-brand-dark" : "font-medium hover:bg-canvas"
  }`;
}
