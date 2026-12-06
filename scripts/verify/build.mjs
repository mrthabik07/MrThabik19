import { build } from "/opt/npm-tools/node_modules/esbuild/lib/main.js";
import { createRequire } from "node:module";
const root = new URL("../../", import.meta.url).pathname;
await build({
  entryPoints: [root + "scripts/verify/rec.tsx"], bundle: true, outfile: root + "scripts/verify/dist/rec.js",
  jsx: "automatic", format: "iife", logLevel: "warning",
  define: { "process.env.NODE_ENV": '"development"', "process.env.NEXT_PUBLIC_FRAMES_BASE_URL": "undefined" },
  alias: { "@": root + "src", gsap: root + "scripts/verify/stubs/gsap.ts", "framer-motion": root + "scripts/verify/stubs/motion.tsx", "lucide-react": root + "scripts/verify/stubs/lucide.tsx", "simple-icons": root + "scripts/verify/stubs/simpleicons.ts" },
  nodePaths: ["/opt/npm-tools/node_modules", "/usr/local/lib/node_modules", "/usr/lib/node_modules"],
});
console.log("built");
