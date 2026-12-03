import { test, expect } from "@playwright/test";

test("INJAZ case study credits the public website separately from the platform", async ({ page }) => {
  await page.goto("/projects/injaz/");
  await expect(page.getByRole("heading", { name: "Public product website — designed and developed by me" })).toBeVisible();
  await expect(page.getByText("I designed and developed its public product website.")).toBeVisible();
  await expect(page.getByRole("link", { name: "Visit the public INJAZ website" }))
    .toHaveAttribute("href", "https://injaz-web.pages.dev/");

  await page.goto("/ar/projects/injaz/");
  await expect(page.getByRole("heading", { name: "الموقع التعريفي العام — من تصميمي وتطويري" })).toBeVisible();
  await expect(page.getByText("صممت وطورت الموقع التعريفي العام لمنصة إنجاز.")).toBeVisible();
  await expect(page.getByRole("link", { name: "زيارة موقع إنجاز التعريفي" }))
    .toHaveAttribute("href", "https://injaz-web.pages.dev/");
});
