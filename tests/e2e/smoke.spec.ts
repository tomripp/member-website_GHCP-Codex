import { expect, test } from "@playwright/test";

test("root redirects to EN homepage", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.getByRole("heading", { name: "Professional Knowledge Hub" })).toBeVisible();
});

test("DE homepage shows localized title", async ({ page }) => {
  await page.goto("/de");
  await expect(page.getByRole("heading", { name: "Professionelles Wissensportal" })).toBeVisible();
});

test("auth pages are reachable", async ({ page }) => {
  await page.goto("/en/login");
  await expect(page.getByRole("heading", { name: "Login" })).toBeVisible();

  await page.goto("/en/register");
  await expect(page.getByRole("heading", { name: "Register" })).toBeVisible();
});

test("footer impressum link works", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("link", { name: "Impressum" }).click();
  await expect(page).toHaveURL(/\/en\/impressum$/);
  await expect(page.getByRole("heading", { name: "Impressum" })).toBeVisible();
  await expect(page.getByText("Placeholder Media GmbH")).toBeVisible();
});
