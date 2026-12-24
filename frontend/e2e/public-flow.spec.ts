import { test, expect } from "@playwright/test";

test("home page offers patient and hospital entry points", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /book a hospital token/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /i am a patient/i })).toHaveAttribute("href", "/book");
  await expect(page.getByRole("link", { name: /i am a hospital/i })).toHaveAttribute("href", "/hospital/open");
});

test("hospital registration page renders its form", async ({ page }) => {
  await page.goto("/register");
  await expect(page.getByRole("heading", { name: /register/i })).toBeVisible();
  await expect(page.getByRole("button", { name: /register hospital/i })).toBeVisible();
});
