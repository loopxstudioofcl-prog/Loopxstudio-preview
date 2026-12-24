import fs from "node:fs";
import path from "node:path";
const root = process.cwd();
const srcDir = path.join(root, "assets-base64");
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full);
    else if (e.name.endsWith(".b64")) {
      const rel = path.relative(srcDir, full).slice(0, -4);
      const out = path.join(root, rel);
      fs.mkdirSync(path.dirname(out), { recursive: true });
      fs.writeFileSync(out, Buffer.from(fs.readFileSync(full, "utf8"), "base64"));
      console.log("decoded", rel);
    }
  }
}
walk(srcDir);
