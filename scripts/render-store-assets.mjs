import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { createServer } from "vite";

process.chdir(fileURLToPath(new URL("..", import.meta.url)));
const server = await createServer({
  configFile: "store-assets/source/vite.config.ts",
  server: { host: "127.0.0.1", port: 0, hmr: false },
});
await server.listen();
const base = server.resolvedUrls.local[0] + "store-assets/source/";
let browser;
try {
  browser = await chromium.launch();
  const page = await browser.newPage();
  page.on("pageerror", (error) => console.error(error.message));
  for (const lang of ["zh", "en"]) {
    const suffix = lang === "en" ? "-en" : "";
    const save = async (name, width, height, path) => {
      await page.setViewportSize({width, height});
      await page.goto(base + path);
      if (name.startsWith("screenshot")) {
        const popup = page.frameLocator("iframe");
        const expected = name.includes("03") ? (lang === "en" ? "4 URLs copied" : "已复制 4 个") :
          (lang === "en" ? "Copy all URLs" : "复制全部网址");
        await popup.getByRole("button", {name: expected}).waitFor({timeout: 8000});
      }
      await page.evaluate(() => document.fonts.ready);
      const data = await page.screenshot({ animations: "disabled" });
      for (const store of ["chrome", "edge"]) {
        const folder = "store-assets/" + store + (suffix ? "/en" : "");
        const file = store === "chrome" ? name.replace("promo-1400", "marquee-1400") : name;
        await mkdir(folder, { recursive: true });
        await writeFile(folder + "/" + file + ".png", data);
      }
      console.log(lang, name);
    };
    await save("promo-440x280",440,280,"promo-small" + suffix + ".svg");
    await save("promo-1400x560",1400,560,"promo-large" + suffix + ".svg");
    const shots = ["screenshot", "screenshot-knowledge", "screenshot-extension"];
    for (const [index, shot] of shots.entries()) {
      await save("screenshot-1280x800-0" + (index + 1),1280,800,shot + ".html?lang=" + lang);
    }
  }
} finally {
  await browser?.close();
  await server.close();
}
