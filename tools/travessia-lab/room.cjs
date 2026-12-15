const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME || "/usr/bin/chromium",
  });
  try {
    const page = await browser.newPage();
    page.on("pageerror", console.error);
    await page.addScriptTag({ path: require.resolve("phaser") });
    console.log(
      await page.evaluate(
        () =>
          new Promise((resolve) => {
            let tick = 0,
              speed = 0,
              hits = 0,
              ready,
              actor,
              x = 48,
              y = 193;
            new Phaser.Game({
              type: Phaser.CANVAS,
              width: 420,
              height: 236,
              audio: { noAudio: true },
              scene: {
                create() {
                  const block = (x, y, w, h) =>
                    this.add.rectangle(x, y, w, h, 0xffffff).setOrigin(0);
                  block(0, 193, 420, 10);
                  block(96, 150, 134, 8);
                  block(158, 130, 14, 20);
                  actor = block(41, 173, 14, 20);
                },
                update() {
                  if (!tick) {
                    speed = -7.5;
                    ready = performance.now();
                  }
                  if (tick < 45) x += 2;
                  speed += 0.4;
                  const before = y;
                  y += speed;
                  if (x >= 96 && x <= 230 && before <= 150 && y >= 150) {
                    y = 150;
                    speed = 0;
                  }
                  if (
                    [8, 31, 54, 77].includes(tick) &&
                    Math.abs(x - 158) <= 48 &&
                    Math.abs(y - 150) <= 22
                  )
                    hits++;
                  actor.setPosition(x - 7, y - 20);
                  if (++tick === 120)
                    resolve({ x, y, hits, ready, elapsed: performance.now() });
                },
              },
            });
          }),
      ),
    );
  } finally {
    await browser.close();
  }
})();
