#!/usr/bin/env node
// 给预览目录里的每个 HTML 生成桌面和手机两种宽度的截图，供自己检查和给用户看。
//   node shoot.mjs <预览目录> [--tall] [--url-base http://127.0.0.1:8000/]
// --tall        额外生成一张 2200px 高的桌面长图，用来看第一屏以下的结构
// --url-base    预览需要通过本地服务器打开时，传入服务器地址
// 只依赖本机已安装的 Chrome 或 Chromium，不需要安装其他包。

import { execFile } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";

const run = promisify(execFile);

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const SIZES = {
  desktop: "1280,800",
  mobile: "390,844",
  tall: "1280,2200",
};

function findChrome() {
  return CHROME_CANDIDATES.find((candidate) => existsSync(candidate)) ?? null;
}

function parseArgs(argv) {
  const options = { dir: null, tall: false, urlBase: null };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--tall") options.tall = true;
    else if (arg === "--url-base") options.urlBase = argv[i + 1] ?? null;
    else if (!arg.startsWith("--") && argv[i - 1] !== "--url-base") options.dir = arg;
  }
  return options;
}

async function shoot(chrome, profileDir, url, size, output) {
  await run(chrome, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    `--window-size=${size}`,
    // 留出时间让网络字体加载完成，否则截图里是回退字体。
    "--virtual-time-budget=8000",
    `--user-data-dir=${profileDir}`,
    `--screenshot=${output}`,
    url,
  ], { timeout: 90000 });
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (!options.dir) {
    console.error("用法：node shoot.mjs <预览目录> [--tall] [--url-base <地址>]");
    process.exit(2);
  }

  const chrome = findChrome();
  if (!chrome) {
    console.error("没有找到 Chrome 或 Chromium。可以用 CHROME_PATH 环境变量指定浏览器路径。");
    process.exit(1);
  }

  const dir = resolve(options.dir);
  // index.html 是对比页，里面已经包含了各个预览，不单独截图。
  const files = readdirSync(dir).filter((name) => name.endsWith(".html") && name !== "index.html").sort();
  if (files.length === 0) {
    console.error(`${dir} 里没有找到预览用的 HTML 文件。`);
    process.exit(1);
  }

  const outputDir = join(dir, "shots");
  mkdirSync(outputDir, { recursive: true });
  // 使用临时用户目录，避免和你正在使用的 Chrome 抢占配置。
  const profileDir = mkdtempSync(join(tmpdir(), "design-directions-chrome-"));
  const sizes = ["desktop", "mobile"];
  if (options.tall) sizes.push("tall");

  try {
    for (const file of files) {
      const url = options.urlBase
        ? `${options.urlBase.replace(/\/$/, "")}/${file}`
        : pathToFileURL(join(dir, file)).href;
      const stem = basename(file, ".html");
      for (const label of sizes) {
        const output = join(outputDir, `${stem}-${label}.png`);
        await shoot(chrome, profileDir, url, SIZES[label], output);
        console.log(output);
      }
    }
  } finally {
    rmSync(profileDir, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
