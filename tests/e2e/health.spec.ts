import { expect, test } from "@playwright/test";

test("web connects to API and SQLite", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Calendar" })).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("API: ok");
});
