const { readdirSync, readFileSync, writeFileSync, mkdirSync } = process.getBuiltinModule("node:fs");
const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir).find((f) => f.endsWith(".in")) || readdirSync(inDir)[0];
const buf = readFileSync(inDir + "/" + name);
const out = [];
const chars = new Uint8Array(64);
let len = 0;
let bad = false;
function answer() {
  if (len < 2 || chars[0] < 65 || chars[0] > 90 || chars[1] < 65 || chars[1] > 90) {
    out.push("XX INVALID");
    return;
  }
  const cc = String.fromCharCode(chars[0], chars[1]);
  let ok = !bad && len >= 15 && len <= 34;
  if (ok) {
    if (chars[2] < 48 || chars[2] > 57 || chars[3] < 48 || chars[3] > 57) ok = false;
  }
  if (ok) {
    let rem = 0;
    for (let k = 4; k < len + 4; k++) {
      const c = chars[k < len ? k : k - len];
      rem = c >= 48 && c <= 57 ? rem * 10 + (c - 48) : rem * 100 + (c - 55);
      if (rem > 10000000) rem %= 97;
    }
    ok = rem % 97 === 1;
  }
  out.push(cc + (ok ? " VALID" : " INVALID"));
}
for (let i = 0; i < buf.length; i++) {
  const b = buf[i];
  if (b === 10) {
    answer();
    len = 0;
    bad = false;
    continue;
  }
  if (b === 32) continue;
  let c = b;
  if (c >= 97 && c <= 122) c -= 32;
  if (len < 64) chars[len] = c;
  if (!((c >= 65 && c <= 90) || (c >= 48 && c <= 57))) bad = true;
  len++;
}
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/" + name.replace(/\.in$/, ".out"), out.join("\n") + (out.length ? "\n" : ""));
