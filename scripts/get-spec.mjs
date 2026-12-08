#!/usr/bin/env node
// 下载方向规范，供做预览时参照。
//   node get-spec.mjs --brand linear.app [--out specs]        品牌风格的 DESIGN.md
//   node get-spec.mjs --style "Bento Box Grid" [--out specs]  通用风格的条目
//   node get-spec.mjs --list-styles                            列出全部在用的通用风格
// 只用 Node 18 及以上自带的 fetch，不需要安装其他包。

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const BRAND_BASE = "https://raw.githubusercontent.com/VoltAgent/awesome-design-md/HEAD/design-md";
const STYLES_URL = "https://raw.githubusercontent.com/nextlevelbuilder/ui-ux-pro-max-skill/HEAD/src/ui-ux-pro-max/data/styles.csv";
const STYLE_FIELDS = [
  "Type",
  "Keywords",
  "Primary Colors",
  "Secondary Colors",
  "Effects & Animation",
  "Best For",
  "Do Not Use For",
  "AI Prompt Keywords",
  "CSS/Technical Keywords",
  "Implementation Checklist",
  "Design System Variables",
];

function parseArgs(argv) {
  const options = { brand: null, style: null, out: "specs", listStyles: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--brand") options.brand = argv[i + 1];
    else if (arg === "--style") options.style = argv[i + 1];
    else if (arg === "--out") options.out = argv[i + 1];
    else if (arg === "--list-styles") options.listStyles = true;
  }
  return options;
}

async function fetchText(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`请求失败（${response.status}）：${url}`);
  return response.text();
}

// styles.csv 的单元格里有引号和逗号，按 CSV 的规则拆列。
function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') {
        cell += '"';
        i += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        cell += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[i + 1] === "\n") i += 1;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }
  row.push(cell);
  rows.push(row);
  const [header, ...body] = rows;
  return body
    .filter((cells) => cells.length === header.length)
    .map((cells) => Object.fromEntries(header.map((key, index) => [key, cells[index]])));
}

async function loadStyles(outputDir) {
  const cache = join(outputDir, "styles.csv");
  if (existsSync(cache)) return parseCsv(readFileSync(cache, "utf8"));
  const text = await fetchText(STYLES_URL);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(cache, text);
  return parseCsv(text);
}

function activeStyles(styles) {
  return styles.filter((style) => style.Status === "active");
}

async function saveBrand(slug, outputDir) {
  const text = (await fetchText(`${BRAND_BASE}/${slug}/DESIGN.md`)).trimStart();
  if (!/^(?:---\r?\n|#[ \t]+\S)/.test(text)) throw new Error(`${slug} 的规范内容不符合预期`);
  mkdirSync(outputDir, { recursive: true });
  const file = join(outputDir, `${slug}.DESIGN.md`);
  writeFileSync(file, text);
  const lines = text.split("\n");
  console.log(`已保存 ${file}，共 ${lines.length} 行`);
  console.log("文件开头到第一个 ## 之前是颜色和字体参数。之后的章节：");
  for (const line of lines) {
    if (line.startsWith("## ")) console.log(`  ${line.slice(3)}`);
  }
}

async function printStyle(name, outputDir) {
  const styles = activeStyles(await loadStyles(outputDir));
  const wanted = name.trim().toLowerCase();
  const exact = styles.filter((style) => style["Style Category"].toLowerCase() === wanted);
  if (exact.length === 0) {
    const near = styles.filter((style) => style["Style Category"].toLowerCase().includes(wanted));
    console.error(`没有找到“${name}”。名称相近的有：`);
    for (const style of near) console.error(`  ${style["Style Category"]}`);
    if (near.length === 0) console.error("用 --list-styles 查看全部名称。");
    process.exit(1);
  }
  for (const style of exact) {
    console.log(`# ${style["Style Category"]}`);
    for (const field of STYLE_FIELDS) console.log(`- ${field}：${style[field]}`);
    console.log();
  }
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const outputDir = resolve(options.out);
  if (options.listStyles) {
    for (const style of activeStyles(await loadStyles(outputDir))) console.log(style["Style Category"]);
  } else if (options.brand) {
    await saveBrand(options.brand, outputDir);
  } else if (options.style) {
    await printStyle(options.style, outputDir);
  } else {
    console.error("用法见文件开头的说明。");
    process.exit(2);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
