const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME || "/usr/bin/chromium",
    args: ["--no-sandbox"],
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 844, height: 390 },
      hasTouch: true,
      isMobile: true,
    });
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));
    await page.route("http://localhost/**", (route) => {
      const name = new URL(route.request().url()).pathname.slice(1);
      if (!["index.html", "world.js", "art.js", "game.js"].includes(name))
        return route.abort();
      return route.fulfill({
        body: fs.readFileSync(
          name === "index.html" && process.env.BUILD
            ? process.env.BUILD
            : __dirname + "/" + name,
        ),
        contentType: name.endsWith("js")
          ? "text/javascript"
          : "text/html; charset=utf-8",
      });
    });
    await page.goto("http://localhost/index.html");
    console.log(
      browser.version(),
      await page.evaluate(() => performance.now()),
    );
    for (let i = 0; i < 3; i++) await page.keyboard.press("e");
    const session = await page.context().newCDPSession(page);
    const touchPoints = await page.evaluate(() =>
      [1, 9, 8].map((i) => {
        const rect = document
          .querySelectorAll("button")
          [i].getBoundingClientRect();
        return {
          x: rect.x + rect.width / 2,
          y: rect.y + rect.height / 2,
          id: i,
        };
      }),
    );
    await session.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints,
    });
    await page.waitForFunction(
      () => w.p.x > 50 && w.p.y < 193 && w.p.attack !== undefined,
      {},
      { timeout: 3000 },
    );
    await session.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
    if (process.env.SHOT) await page.screenshot({ path: "/tmp/travessia.png" });
    await page.evaluate(() => window.dispatchEvent(new Event("blur")));
    assert(await page.evaluate(() => w.mode === "pause" && !keys.size));
    await page.keyboard.press("p");
    console.log(
      "fps",
      await page.evaluate(async () => {
        const frame = () => new Promise(requestAnimationFrame);
        const begin = await frame();
        for (let i = 0; i < 119; i++) await frame();
        return 120000 / ((await frame()) - begin);
      }),
    );
    await page.evaluate(() => {
      for (let i = 0; i < 7; i++) {
        w.enter(i);
        draw(w);
      }
      w.mode = "map";
      draw(w);
    });
    await page.evaluate(() => {
      w.data.checkpoint = 4;
      w.mode = "dead";
    });
    await page.keyboard.press("e");
    assert(
      await page.evaluate(
        () => w.id === 4 && w.p.hp === 12 && w.mode === "play",
      ),
    );
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})();
