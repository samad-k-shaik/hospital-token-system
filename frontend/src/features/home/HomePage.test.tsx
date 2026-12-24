import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import HomePage from "./HomePage";

describe("HomePage", () => {
  it("shows the patient and hospital entry points", () => {
    render(<MemoryRouter><HomePage /></MemoryRouter>);
    expect(screen.getByRole("heading", { name: /book a hospital token/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /i am a patient/i })).toHaveAttribute("href", "/book");
    expect(screen.getByRole("link", { name: /i am a hospital/i })).toHaveAttribute("href", "/hospital/open");
  });
});
