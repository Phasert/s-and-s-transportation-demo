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
test("homepage has one driving sequence and distinct service and gallery photographs", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero-image img")).toBeVisible();
  await expect(page.locator(".convoy-route")).toHaveCount(1);
  await expect(
    page.locator(".cinematic-road, .hero-playback, .contact-strip"),
  ).toHaveCount(0);
  const pictures = await page
    .locator(".service-photo img, .preview-photo img")
    .evaluateAll((images) =>
      images.map((image) => {
        const source = new URL(
          (image as HTMLImageElement).src,
          location.origin,
        );
        return source.searchParams.get("url") ?? source.pathname;
      }),
    );
  expect(new Set(pictures).size).toBe(pictures.length);
});
test("the coastal convoy drives continuously in two lanes with clear gaps", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const convoy = page.locator(".convoy-route");
  await convoy.scrollIntoViewIfNeeded();
  const trucks = convoy.locator(".convoy-truck");
  await expect(trucks).toHaveCount(6);
  await expect(convoy.locator('[data-lane="near"]')).toHaveCount(3);
  await expect(convoy.locator('[data-lane="far"]')).toHaveCount(3);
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
  const alignment = await page
    .locator(".convoy-rim-anchor")
    .evaluateAll((anchors) =>
      anchors.map((anchor) => {
        const position = anchor.getBoundingClientRect();
        const rim = anchor.firstElementChild!.getBoundingClientRect();
        const truck = anchor.closest(".convoy-truck")!.getBoundingClientRect();
        return {
          centered:
            Math.abs(position.x + position.width / 2 - rim.x - rim.width / 2) <
              1 &&
            Math.abs(
              position.y + position.height / 2 - rim.y - rim.height / 2,
            ) < 1,
          contained:
            position.left >= truck.left &&
            position.right <= truck.right &&
            position.top >= truck.top &&
            position.bottom <= truck.bottom,
          clipped: getComputedStyle(anchor).overflow === "hidden",
        };
      }),
    );
  expect(alignment).toHaveLength(12);
  expect(
    alignment.every((rim) => rim.centered && rim.contained && rim.clipped),
  ).toBe(true);
  await expect(
    page.getByRole("button", { name: "Play convoy animation" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Play convoy animation" }).click();
  // Sample past the point where the old single run ended (9.2 seconds). Trucks
  // may only jump back while hidden, and must never bunch up or leave the road
  // empty.
  const drive = await convoy.evaluate(async (section) => {
    const elements = Array.from(section.querySelectorAll(".convoy-truck"));
    const frame = section.getBoundingClientRect();
    const read = () =>
      elements
        .map((element) => element.getBoundingClientRect())
        .map(({ left, right }) => ({ left, right }));
    let before = read();
    let visibleJumps = 0;
    let emptyFrames = 0;
    let smallestGap = Infinity;
    const end = performance.now() + 12000;
    while (performance.now() < end) {
      await new Promise(requestAnimationFrame);
      const now = read();
      now.forEach((truck, index) => {
        const last = before[index];
        if (
          truck.left < last.left - 1 &&
          (last.left < frame.right - 1 || truck.right > frame.left + 1)
        )
          visibleJumps++;
      });
      if (
        !now.some(
          (truck) => truck.right > frame.left && truck.left < frame.right,
        )
      )
        emptyFrames++;
      const ordered = [...now].sort((a, b) => a.left - b.left);
      ordered.slice(1).forEach((truck, index) => {
        smallestGap = Math.min(smallestGap, truck.left - ordered[index].right);
      });
      before = now;
    }
    return {
      visibleJumps,
      emptyFrames,
      gapRatio: smallestGap / frame.width,
    };
  });
  expect(drive.visibleJumps).toBe(0);
  expect(drive.emptyFrames).toBe(0);
  expect(drive.gapRatio).toBeGreaterThan(0.25);
  await expect(
    page.getByRole("button", { name: "Pause convoy animation" }),
  ).toBeVisible();
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(convoy).not.toBeInViewport();
  await convoy.locator(".convoy-visibility").scrollIntoViewIfNeeded();
  await expect(
    page.getByRole("button", { name: "Pause convoy animation" }),
  ).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".convoy-control")).toBeHidden();
  await expect(convoy.locator(".convoy-truck:visible")).toHaveCount(3);
});

test("convoy autoplays when the truck lane becomes visible on mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 700 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const lane = page.locator(".convoy-visibility");
  const control = page.locator(".convoy-control");
  await page.evaluate(() => {
    const top =
      document.querySelector(".convoy-route")!.getBoundingClientRect().top +
      scrollY;
    window.scrollTo({ top: top - innerHeight + 100, behavior: "instant" });
  });
  await expect(lane).not.toBeInViewport();
  await expect(control).toHaveAccessibleName("Play convoy animation");
  await lane.scrollIntoViewIfNeeded();
  await expect(
    page.getByRole("button", { name: "Pause convoy animation" }),
  ).toBeVisible({ timeout: 10000 });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(control).toHaveAccessibleName("Play convoy animation");
  await lane.scrollIntoViewIfNeeded();
  await expect(control).toHaveAccessibleName("Pause convoy animation");
  await control.click();
  await expect(control).toHaveAccessibleName("Play convoy animation");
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
        .locator(".hero-image img")
        .evaluate((image) => (image as HTMLImageElement).currentSrc),
    )
    .toContain("hero-mobile.webp");
  const image = page.locator(".hero-image img");
  await expect
    .poll(() =>
      image.evaluate((element) => (element as HTMLImageElement).naturalWidth),
    )
    .toBeGreaterThan(0);
  await expect(image).toHaveCSS("object-fit", "contain");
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
