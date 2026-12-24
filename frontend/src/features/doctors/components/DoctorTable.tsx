import { Button } from "../../../shared/components";
import { formatHours } from "../../../shared/format";
import type { Doctor } from "../api";

type Props = {
  doctors: Doctor[];
  onToggle: (doctor: Doctor) => void;
  onEdit: (doctor: Doctor) => void;
};

export default function DoctorTable({ doctors, onToggle, onEdit }: Props) {
  if (doctors.length === 0) {
    return (
      <p className="rounded-[14px] border border-dashed border-line-strong bg-white p-6 text-muted">
        No doctors yet. Add your first doctor with the form.
      </p>
    );
  }

  return (
    // On a narrow phone the table scrolls sideways inside this box, not the whole page.
    <div className="relative overflow-x-auto rounded-[14px] border border-line bg-white">
      <table className="w-full min-w-[620px] text-left text-[15px]">
        <thead className="bg-canvas text-[13px] text-muted">
          <tr>
            <th scope="col" className="px-3.5 py-3 font-semibold">Doctor</th>
            <th scope="col" className="px-3.5 py-3 font-semibold">Timings</th>
            <th scope="col" className="px-3.5 py-3 font-semibold">Per day</th>
            <th scope="col" className="px-3.5 py-3 font-semibold">Available</th>
            <th scope="col" className="px-3.5 py-3">
              <span className="sr-only">Edit</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {doctors.map((doctor) => (
            <tr key={doctor.id} className={`border-t border-neutral-soft ${doctor.is_available ? "" : "text-muted"}`}>
              <th scope="row" className="px-3.5 py-3 font-normal">
                <span className="block font-semibold">{doctor.name}</span>
                <span className="block text-[13px] text-muted">{doctor.department}</span>
              </th>
              <td className="px-3.5 py-3">{formatHours(doctor.available_from, doctor.available_to)}</td>
              <td className="px-3.5 py-3">{doctor.daily_token_limit}</td>
              <td className="px-3.5 py-3">
                <AvailabilitySwitch doctor={doctor} onToggle={onToggle} />
              </td>
              <td className="px-3.5 py-3 text-right">
                <Button variant="neutral" size="sm" aria-label={`Edit ${doctor.name}`} onClick={() => onEdit(doctor)}>
                  Edit
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AvailabilitySwitch({ doctor, onToggle }: { doctor: Doctor; onToggle: Props["onToggle"] }) {
  const on = doctor.is_available;
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={`${doctor.name} available`}
      onClick={() => onToggle(doctor)}
      className={`inline-flex min-h-11 items-center gap-2.5 text-sm whitespace-nowrap ${on ? "text-brand-dark" : "text-muted"}`}
    >
      <span className={`flex h-6 w-10 flex-none items-center rounded-full px-[3px] ${on ? "justify-end bg-brand" : "bg-line-strong"}`}>
        <span className="size-[18px] rounded-full bg-white" />
      </span>
      {on ? "Available" : "Not available"}
    </button>
  );
}
