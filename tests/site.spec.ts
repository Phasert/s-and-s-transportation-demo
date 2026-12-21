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
    "/our-values",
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
    await expect(page.locator("body")).not.toContainText(
      /\bdemo(?:nstration)?\b|awaiting confirmation|to be confirmed/i,
    );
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
  await page.getByRole("button", { name: "Finish review" }).click();
  await expect(page.getByRole("status")).toContainText("have not been sent");
  expect(posts).toHaveLength(0);
  await page.getByRole("button", { name: "Start another request" }).click();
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
    "/our-values",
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
test("photographic truck drives through the cinematic road and can be replayed", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const truck = page.locator(".cinematic-truck");
  const rim = page.locator(".cinematic-truck .front-rim");
  await page.locator(".cinematic-road").scrollIntoViewIfNeeded();
  await expect(truck).toBeVisible();
  const replay = page.getByRole("button", { name: "Replay truck animation" });
  await replay.click();
  const initialPosition = await truck.evaluate(
    (element) => element.getBoundingClientRect().left,
  );
  const initialRotation = await rim.evaluate(
    (element) => getComputedStyle(element).transform,
  );
  await expect
    .poll(
      () => truck.evaluate((element) => element.getBoundingClientRect().left),
      { timeout: 7000 },
    )
    .toBeGreaterThan(initialPosition + 50);
  await expect
    .poll(() => rim.evaluate((element) => getComputedStyle(element).transform))
    .not.toBe(initialRotation);
  await replay.click();
  await expect
    .poll(() =>
      truck.evaluate((element) => element.getBoundingClientRect().left),
    )
    .toBeLessThan(initialPosition + 50);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(replay).toBeHidden();
  await expect(truck).toBeVisible();
});

test("the hero driving shot starts on page load and supports pause and replay", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const heroTruck = page.locator(".hero-driving-truck");
  const wheel = heroTruck.locator(".front-rim");
  const initialPosition = await heroTruck.evaluate(
    (element) => element.getBoundingClientRect().left,
  );
  const initialRotation = await wheel.evaluate(
    (element) => getComputedStyle(element).transform,
  );
  await expect
    .poll(
      () =>
        heroTruck.evaluate((element) => element.getBoundingClientRect().left),
      { timeout: 5000 },
    )
    .toBeGreaterThan(initialPosition + 30);
  await expect
    .poll(() =>
      wheel.evaluate((element) => getComputedStyle(element).transform),
    )
    .not.toBe(initialRotation);
  await page.getByRole("button", { name: "Pause hero animation" }).click();
  await expect(
    page.getByRole("button", { name: "Play hero animation" }),
  ).toBeVisible();
  const pausedTransform = await heroTruck.evaluate(
    (element) => getComputedStyle(element).transform,
  );
  await page.waitForTimeout(200);
  expect(
    await heroTruck.evaluate((element) => getComputedStyle(element).transform),
  ).toBe(pausedTransform);
  await page.getByRole("button", { name: "Play hero animation" }).click();
  const replay = page.getByRole("button", { name: "Replay hero animation" });
  await expect(replay).toBeVisible({ timeout: 9000 });
  const truckBounds = await heroTruck.evaluate((element) => ({
    left: element.getBoundingClientRect().left,
    right: element.getBoundingClientRect().right,
    viewport: innerWidth,
  }));
  expect(truckBounds.left).toBeGreaterThanOrEqual(0);
  expect(truckBounds.right).toBeLessThanOrEqual(truckBounds.viewport);
  await replay.click();
  await expect(
    page.getByRole("button", { name: "Pause hero animation" }),
  ).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".hero-playback")).toBeHidden();
  await expect(heroTruck).toBeVisible();
});

test("the coastal convoy carries three different loaded trucks across the homepage", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const convoy = page.locator(".convoy-route");
  await convoy.scrollIntoViewIfNeeded();
  const trucks = convoy.locator(".convoy-truck");
  await expect(trucks).toHaveCount(3);
  const initial = await trucks.evaluateAll((elements) =>
    elements.map((element) => element.getBoundingClientRect().left),
  );
  await expect
    .poll(
      () =>
        trucks.evaluateAll(
          (elements, starts) =>
            elements.every(
              (element, index) =>
                element.getBoundingClientRect().left > starts[index] + 35,
            ),
          initial,
        ),
      { timeout: 8000 },
    )
    .toBe(true);
  await page.getByRole("button", { name: "Pause convoy animation" }).click();
  await expect(
    page.getByRole("button", { name: "Play convoy animation" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Play convoy animation" }).click();
  await expect(
    page.getByRole("button", { name: "Replay convoy animation" }),
  ).toBeVisible({ timeout: 12000 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".convoy-control")).toBeHidden();
});

test("mobile hero uses a portrait scene and all values have a dedicated page", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect
    .poll(() =>
      page
        .locator(".hero-driving-backdrop img")
        .evaluate((image) => (image as HTMLImageElement).currentSrc),
    )
    .toContain("hero-road-mobile.webp");
  const bounds = await page
    .locator(".hero-driving-truck")
    .evaluate((element) => ({
      left: element.getBoundingClientRect().left,
      right: element.getBoundingClientRect().right,
      viewport: innerWidth,
    }));
  expect(bounds.left).toBeGreaterThanOrEqual(0);
  expect(bounds.right).toBeLessThanOrEqual(bounds.viewport);
  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Our Values" })
    .click();
  await expect(page).toHaveURL("/our-values");
  for (const title of [
    "Punctuality.",
    "Efficiency.",
    "Commitment.",
    "Communication.",
  ]) {
    await expect(
      page.getByRole("heading", { name: title, exact: true }),
    ).toBeVisible();
  }
});
