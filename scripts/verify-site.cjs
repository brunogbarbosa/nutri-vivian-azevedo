const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const { chromium } = require("playwright");
const { AxeBuilder } = require("@axe-core/playwright");
const sharp = require("sharp");

const url = "http://127.0.0.1:3000";
const photo = "/images/vivian-hero.jpg";
const viewports = [
  [1920, 1080], [1440, 900], [1280, 800], [1024, 768], [768, 1024],
  [430, 932], [390, 844], [375, 667], [320, 568], [844, 390], [667, 375],
];
const destination = ".review";

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt++) {
    const response = await fetch(url).catch(() => null);
    if (response?.ok) return;
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  throw new Error("O servidor de produção não respondeu");
}

async function ensureInternalAndContactLinks(page) {
  const links = await page.locator("a[href]").evaluateAll(items => items.map(item => item.getAttribute("href")));
  for (const href of new Set(links)) {
    if (href.startsWith("#")) {
      assert.equal(await page.locator(href).count(), 1, href);
      continue;
    }
    assert.ok(
      href === "https://www.instagram.com/vivianazevedonutri/" ||
        href === "https://linktr.ee/vivianazevedonutricionista",
      href,
    );
  }
}

function luminance([red, green, blue]) {
  const linear = [red, green, blue].map(value => {
    const channel = value / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
}

async function checkHeroContrast(hero, capture) {
  const targets = hero.locator("h1 > *, h1 + p, h1 + p + a > span:first-child");
  const regions = await targets.evaluateAll(items => items.map(item => {
    const hero = item.closest("section").getBoundingClientRect();
    const rect = item.getBoundingClientRect();
    const color = getComputedStyle(item).color.match(/\d+/g).slice(0, 3).map(Number);
    const minimum = item.closest("h1") ? 3 : 4.5;
    item.style.color = "transparent";
    return { left: rect.left - hero.left, top: rect.top - hero.top, width: rect.width, height: rect.height, color, minimum, label: item.textContent };
  }));
  const background = await hero.screenshot({ animations: "disabled" });
  await targets.evaluateAll(items => items.forEach(item => item.style.removeProperty("color")));
  const { data: foreground, info } = await sharp(capture).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const pixels = await sharp(background).removeAlpha().raw().toBuffer();
  for (const region of regions) {
    let minRatio = Infinity;
    let samples = 0;
    const foregroundLuminance = luminance(region.color);
    for (let y = Math.max(0, Math.floor(region.top)); y < Math.min(info.height, Math.ceil(region.top + region.height)); y++) {
      for (let x = Math.max(0, Math.floor(region.left)); x < Math.min(info.width, Math.ceil(region.left + region.width)); x++) {
        const i = (y * info.width + x) * info.channels;
        const base = [pixels[i], pixels[i + 1], pixels[i + 2]];
        if (!region.color.every((color, channel) => Math.abs(color - foreground[i + channel]) <= 2)) continue;
        if (base.every((color, channel) => Math.abs(color - foreground[i + channel]) <= 8)) continue;
        const backgroundLuminance = luminance(base);
        const ratio = (Math.max(foregroundLuminance, backgroundLuminance) + 0.05) / (Math.min(foregroundLuminance, backgroundLuminance) + 0.05);
        minRatio = Math.min(ratio, minRatio);
        samples++;
      }
    }
    assert(samples > 0, "Não foi possível medir o contraste de " + region.label);
    assert(minRatio >= region.minimum, region.label + " tem contraste mínimo de " + minRatio.toFixed(2) + ":1");
  }
}

async function checkViewport(page, width, height) {
  await page.setViewportSize({ width, height });
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  const hero = page.locator("#inicio");
  const heading = hero.getByRole("heading", { level: 1 });
  const cta = hero.getByRole("link", { name: "Agendar consulta" });
  const source = await hero.locator("img").evaluate(async img => {
    await img.decode();
    return new URL(img.currentSrc).searchParams.get("url") ?? new URL(img.currentSrc).pathname;
  });
  assert.equal(source, photo);
  assert.equal(await hero.locator("img").evaluate(img => getComputedStyle(img).objectFit), "cover");
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, "overflow horizontal");
  const lines = await heading.locator(":scope > *").evaluateAll(items => items.map(item => {
    const { left, right } = item.getBoundingClientRect();
    return { left, right };
  }));
  assert.equal(lines.length, 3);
  assert(lines.every(line => line.left >= 0 && line.right <= width), "título cortado");
  const ctaBox = await cta.boundingBox();
  const signature = await hero.locator("div").last().boundingBox();
  assert(ctaBox.height >= 44 && ctaBox.x + ctaBox.width <= width, "CTA cortado");
  assert(ctaBox.y + ctaBox.height < signature.y, "CTA sobre a assinatura");
  if (width > height && height <= 600) assert(ctaBox.y + ctaBox.height <= height, "CTA abaixo da primeira tela em paisagem");
  assert.equal(await page.locator('meta[property="og:image"]').count(), 0);
  assert.equal((await page.request.get("/icon.svg")).status(), 200);
  const heroCapture = await hero.screenshot({ animations: "disabled" });
  await fs.writeFile(`${destination}/hero-${width}.jpg`, await sharp(heroCapture).jpeg({ quality: 87 }).toBuffer());
  await checkHeroContrast(hero, heroCapture);

  if ([1440, 390].includes(width)) {
    await ensureInternalAndContactLinks(page);
    await page.locator("img").evaluateAll(images => images.forEach(img => { img.loading = "eager"; }));
    await page.waitForFunction(() => Array.from(document.images).every(img => img.complete && img.naturalWidth > 0));
    const full = await page.screenshot({ fullPage: true, type: "jpeg", quality: 86 });
    await fs.writeFile(`${destination}/pagina-${width}.jpg`, full);
    const compact = await sharp(full).resize({ width: width === 1440 ? 480 : 260 }).jpeg({ quality: 82 }).toBuffer();
    await fs.writeFile(`${destination}/pagina-compacta-${width}.jpg`, compact);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    assert.deepEqual(results.violations.map(({ id, nodes }) => ({ id, nodes: nodes.map(node => node.target) })), []);
  }
}

async function checkInteractions(page) {
  await page.setViewportSize({ width: 390, height: 667 });
  await page.goto(url);
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Pular para o conteúdo" });
  assert(await skip.evaluate(node => node === document.activeElement));
  await page.keyboard.press("Enter");
  assert(await page.locator("main").evaluate(node => node === document.activeElement));
  await page.goto(url);
  const menu = page.getByRole("button", { name: "Abrir menu" });
  await menu.focus();
  await page.keyboard.press("Enter");
  const nav = page.getByRole("navigation", { name: "Navegação mobile" });
  assert(await nav.isVisible());
  await page.screenshot({ path: destination + "/menu-390.jpg", type: "jpeg", quality: 88 });
  const numbers = await nav.locator("small").allTextContents();
  assert.deepEqual(numbers, ["", "01", "02", "03", "04", "05", ""]);
  assert(await nav.evaluate(node => node.scrollHeight > node.clientHeight));
  await page.keyboard.press("Tab");
  assert(await nav.getByRole("link", { name: "Início" }).evaluate(node => node === document.activeElement));
  await page.keyboard.press("Escape");
  assert(await menu.evaluate(node => node === document.activeElement));
  assert.equal(await nav.isVisible(), false);
  await page.keyboard.press("Enter");
  await nav.getByRole("link", { name: "Sobre" }).click();
  assert.equal(new URL(page.url()).hash, "#vivian");
  assert.equal(await nav.isVisible(), false);
  await page.waitForFunction(() => document.activeElement?.id === "vivian");
  await menu.click();
  assert.equal(await nav.getByRole("link", { name: "Sobre" }).getAttribute("aria-current"), "location");
  await page.keyboard.press("Escape");

  const faq = page.locator("#antes-de-comecar");
  const questions = faq.getByRole("button");
  assert.equal(await questions.nth(1).getAttribute("aria-expanded"), "true");
  await questions.first().focus();
  await page.keyboard.press("Space");
  assert.equal(await questions.first().getAttribute("aria-expanded"), "true");
  assert.equal(await questions.nth(1).getAttribute("aria-expanded"), "false");
  await page.keyboard.press("Enter");
  assert.equal(await faq.locator('button[aria-expanded="true"]').count(), 0);
  await questions.last().click();
  assert.equal(await faq.getByRole("link", { name: "@vivianazevedonutri" }).getAttribute("href"), "https://www.instagram.com/vivianazevedonutri/");
}

async function checkMotion(page) {
  const ribbon = page.locator(".values-track");
  assert.equal(await ribbon.evaluate(node => getComputedStyle(node).animationName), "none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(url);
  await page.waitForFunction(() => document.querySelectorAll("#inicio h1 .is-visible").length === 3);
  await ribbon.scrollIntoViewIfNeeded();
  await page.waitForFunction(() => getComputedStyle(document.querySelector(".values-track")).animationPlayState === "running");
  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.equal(await ribbon.evaluate(node => getComputedStyle(node).animationName), "none");
  assert.equal(await page.locator("html").evaluate(node => getComputedStyle(node).scrollBehavior), "auto");
}

async function verify() {
  await waitForServer();
  await fs.mkdir(destination, { recursive: true });
  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({ baseURL: url, reducedMotion: "reduce" });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    const failures = [];
    for (const [width, height] of viewports) {
      try {
        await checkViewport(page, width, height);
        console.log(`OK ${width}×${height}`);
      } catch (error) {
        console.error(error);
        failures.push(new Error(`Falha em ${width}×${height}`, { cause: error }));
      }
    }
    await checkInteractions(page);
    await checkMotion(page);
    if (failures.length) throw new AggregateError(failures, "Falhas na revisão responsiva");
    assert.deepEqual(errors, []);
    console.log("OK contatos, navegação, teclado, FAQ, acessibilidade e movimento reduzido");
  } finally {
    await browser.close();
  }
}

verify().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
