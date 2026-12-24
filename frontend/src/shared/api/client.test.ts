import { describe, expect, it } from "vitest";
import { ApiError, errorMessage } from "./client";
describe("ApiError", () => {
  it("returns the message for a failed request", () => {
    expect(errorMessage(new ApiError(409, "Doctor is full"))).toBe("Doctor is full");
    expect(errorMessage(new Error("internal"))).toContain("Something went wrong");
  });
});
