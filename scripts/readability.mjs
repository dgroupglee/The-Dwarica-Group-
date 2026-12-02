import fs from 'node:fs';
import path from 'node:path';

function files(dir, found = []) {
  if (!fs.existsSync(dir)) return found;
  for (const name of fs.readdirSync(dir)) {
    const file = path.join(dir, name);
    const stat = fs.statSync(file);
    if (stat.isDirectory()) files(file, found);
    else if (/\.(jsx|js|md|html)$/.test(name)) found.push(file);
  }
  return found;
}
function syllables(word) {
  const value = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!value) return 0;
  let count = (value.match(/[aeiouy]+/g) || []).length;
  if (value.endsWith('e') && !/(le|ye)$/.test(value)) count -= 1;
  return Math.max(1, count);
}
function grade(text) {
  const sentences = Math.max(1, (text.match(/[.!?]+/g) || []).length);
  const words = text.match(/\b[a-zA-Z]+\b/g) || [];
  if (!words.length) return 0;
  const syllableCount = words.reduce((sum, word) => sum + syllables(word), 0);
  return 0.39 * (words.length / sentences) + 11.8 * (syllableCount / words.length) - 15.59;
}

let worst = [];
for (const file of [...files('src/components'), ...files('src/pages'), ...files('docs')]) {
  if (file.includes('/docs/reference/')) continue;
  const text = fs.readFileSync(file, 'utf8');
  for (const paragraph of text.replace(/<[^>]+>/g, ' ').split(/\n|[.!?]\s/)) {
    const clean = paragraph.replace(/[`'"{}[\]()]/g, ' ').trim();
    if (clean.split(/\s+/).length < 8) continue;
    const score = grade(clean);
    if (score > 9) worst.push({ file, score, text: clean.slice(0, 180) });
  }
}
worst.sort((a, b) => b.score - a.score);
console.log(`[WARN] readability: ${worst.length} paragraphs above grade 9`);
worst.slice(0, 20).forEach((item) => console.log(`${item.file}: grade ${item.score.toFixed(1)} - ${item.text}`));
