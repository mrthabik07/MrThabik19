import { build } from "/opt/npm-tools/node_modules/esbuild/lib/main.js";
import fs from "node:fs";
const root = new URL("../../", import.meta.url).pathname;
await build({ entryPoints:[root+"scripts/preview/entry.tsx"], bundle:true, outfile:root+"scripts/preview/dist.js", jsx:"automatic", format:"iife", minify:true, logLevel:"warning",
 define:{"process.env.NODE_ENV":'"production"',"process.env.NEXT_PUBLIC_FRAMES_BASE_URL":"undefined"},
 alias:{"@":root+"src",gsap:root+"scripts/preview/gsap.ts","framer-motion":root+"scripts/verify/stubs/motion.tsx","lucide-react":root+"scripts/verify/stubs/lucide.tsx","simple-icons":root+"scripts/verify/stubs/simpleicons.ts"},
 nodePaths:["/opt/npm-tools/node_modules","/usr/local/lib/node_modules","/usr/lib/node_modules"]});
fs.writeFileSync(root+"scripts/preview/index.html","");const css=fs.readFileSync(root+"src/styles/film.css","utf8"), js=fs.readFileSync(root+"scripts/preview/dist.js","utf8");
const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>MR THABIK Portfolio</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@500;700;800&display=swap" rel="stylesheet">
<style>:root{--font-display:'Anton';--font-body:'Inter';color-scheme:dark}html,body{margin:0;background:#0a0710}body{overflow-x:hidden}${css}</style></head>
<body><div id="root"></div><script>${js.replace(/<\/script/g,"<\\/script")}</script></body></html>`;
fs.writeFileSync(root+"scripts/preview/index.html",html); console.log((html.length/1e6).toFixed(1)+" MB");
