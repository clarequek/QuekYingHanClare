// Expo's static export writes @font-face rules with `font-display: auto`, which
// hides text until every custom font has downloaded. Swap shows the fallback
// font straight away, so the hero text paints immediately.
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'dist');
let changed = 0;
const walk = (d) => {
  for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (entry.name.endsWith('.html')) {
      const html = fs.readFileSync(p, 'utf8');
      const next = html.replace(/font-display:\s*auto/g, 'font-display:swap');
      if (next !== html) {
        fs.writeFileSync(p, next);
        changed++;
      }
    }
  }
};
walk(dir);
console.log(`font-display: swap applied to ${changed} file(s)`);
