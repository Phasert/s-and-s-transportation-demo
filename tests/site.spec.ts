import { test, expect } from "@playwright/test";

test("all pages and service details resolve; local images load", async ({
  page,
}) => {
  const paths = [
    "/",
    "/about",
    "/services",
    "/services/general-transport",
    "/services/building-materials",
    "/services/tobago-deliveries",
    "/gallery",
    "/quote",
    "/contact",
  ];
  for (const path of paths) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
    await expect(
      page.getByText("Website Concept by Summit Marketing Group."),
    ).toBeAttached();
    const imageURLs = await page
      .locator("main img")
      .evaluateAll(
        (imgs) =>
          imgs
            .map((img) => (img as HTMLImageElement).getAttribute("src"))
            .filter(Boolean) as string[],
      );
    for (const url of imageURLs) {
      const imageResponse = await page.request.get(url);
      expect(imageResponse.ok(), url).toBeTruthy();
    }
  }
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Services" })
    .click();
  await expect(page).toHaveURL("/services");
  await page.getByRole("link", { name: "Explore service" }).first().click();
  await expect(page).toHaveURL("/services/general-transport");
  await page
    .getByRole("main")
    .getByRole("link", { name: "Request a Quote" })
    .first()
    .click();
  await expect(page).toHaveURL(/quote\?service=general-transport/);
});

test("quote validation, conditional fields, review and local confirmation", async ({
  page,
}) => {
  await page.goto("/quote?service=tobago-deliveries");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByText("Enter a name.")).toBeVisible();
  await page.getByLabel("Customer name").fill("Demo Customer");
  await page.getByLabel("Email address").fill("demo@example.com");
  await page.getByLabel("Phone number").fill("8685550100");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByLabel("Service required")).toHaveValue(
    "tobago-deliveries",
  );
  await expect(page.getByLabel("Inter-island arrangements")).toBeVisible();
  await page.getByLabel("Service required").selectOption("building-materials");
  await expect(
    page.getByLabel("Site access or unloading details"),
  ).toBeVisible();
  await expect(page.getByLabel("Inter-island arrangements")).toHaveCount(0);
  await page.getByLabel("Service required").selectOption("tobago-deliveries");
  await page.getByRole("button", { name: "Review request" }).click();
  await expect(page.getByText("Enter a pickup location.")).toBeVisible();
  await page.getByLabel("Pickup location").fill("Chaguanas");
  await page.getByLabel("Destination").fill("Scarborough");
  await page.getByLabel("Preferred service date").fill("2099-01-01");
  await page
    .getByLabel("Cargo or job description")
    .fill("Ten boxes of sample goods");
  await page.getByRole("button", { name: "Review request" }).click();
  await expect(page.getByText("Ten boxes of sample goods")).toBeVisible();
  await page.getByRole("button", { name: "Back" }).click();
  await expect(page.getByLabel("Pickup location")).toHaveValue("Chaguanas");
  await page.getByRole("button", { name: "Review request" }).click();
  const posts: string[] = [];
  page.on("request", (request) => {
    if (request.method() === "POST") posts.push(request.url());
  });
  await page.getByRole("button", { name: "Complete demo request" }).click();
  await expect(page.getByRole("status")).toContainText(
    "It was not transmitted",
  );
  expect(posts).toHaveLength(0);
  await page.getByRole("button", { name: "Try another request" }).click();
  await expect(page.getByLabel("Customer name")).toHaveValue("");
});

test("gallery filters and keyboard lightbox controls work", async ({
  page,
}) => {
  await page.goto("/gallery");
  await page.getByRole("button", { name: "Company photographs" }).click();
  await expect(page.locator(".gallery-tile")).toHaveCount(3);
  await page
    .getByRole("button", { name: "View Loaded dropside truck" })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("dialog")).toContainText("Materials in transit");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await page.getByRole("button", { name: "Illustrative photographs" }).click();
  await expect(page.locator(".gallery-tile")).toHaveCount(3);
});

test("mobile menu, layout sizes, and reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    );
    expect(overflow, "Home at " + width).toBe(false);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).toBeVisible();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Gallery" })
    .click();
  await expect(page).toHaveURL("/gallery");
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).not.toBeVisible();
  for (const path of [
    "/about",
    "/services",
    "/services/general-transport",
    "/gallery",
    "/quote",
    "/contact",
  ]) {
    await page.goto(path);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      path,
    ).toBe(false);
  }
});
test("GSAP changes the route position on scroll without reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.locator(".route-visual").scrollIntoViewIfNeeded();
  await expect(page.locator(".route-truck")).toBeVisible();
  await page.evaluate(() =>
    window.scrollTo(
      0,
      document.querySelector(".route-visual")!.getBoundingClientRect().top +
        scrollY +
        200,
    ),
  );
  await expect
    .poll(async () =>
      Number.parseFloat(
        await page
          .locator(".route-truck")
          .evaluate((e) => (e as HTMLElement).style.left || "0"),
      ),
    )
    .toBeGreaterThan(10);
});
