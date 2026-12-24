import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import ConfirmationStep from "./ConfirmationStep";
import { cancelToken } from "../api";

vi.mock("../api", async () => {
  const actual = await vi.importActual<typeof import("../api")>("../api");
  return { ...actual, cancelToken: vi.fn() };
});

const booking = {
  token_id: 10,
  token_number: 4,
  hospital_name: "Sunrise Care",
  doctor_name: "Dr Rao",
  token_date: "2026-12-24",
  cancellation_code: "cancel-123",
};
const doctor = { id: 1, name: "Dr Rao", department: "General", available_from: "09:00:00", available_to: "17:00:00", booking_open: true, tokens_left: 4, closed_reason: null };
const patient = { patient_name: "Ravi", phone: "9876543210", age: "30" };

describe("ConfirmationStep", () => {
  it("shows the cancellation code and cancels the token", async () => {
    vi.mocked(cancelToken).mockResolvedValue({ id: 10, token_number: 4, status: "cancelled" });
    render(<MemoryRouter><ConfirmationStep booking={booking} doctor={doctor} patient={patient} /></MemoryRouter>);
    expect(screen.getByText("cancel-123")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /cancel token/i }));
    await waitFor(() => expect(screen.getByText(/cancelled successfully/i)).toBeInTheDocument());
    expect(cancelToken).toHaveBeenCalledWith(10, "cancel-123");
  });
});
