export interface TextItem { str: string; transform: number[]; width: number; height: number }
interface Line { text: string; x: number; right: number; y: number; size: number }

function toLines(items: TextItem[]): Line[] {
  const lines: Line[] = [];
  for (const { str, transform, width, height } of items) {
    if (!str.trim()) continue;
    const [x, y] = [transform[4], transform[5]];
    const size = height || Math.hypot(transform[2], transform[3]) || 10;
    const line = lines[lines.length - 1];
    const gap = line ? x - line.right : 0;
    if (!line || Math.abs(y - line.y) > size * 0.5 || gap < -size) {
      lines.push({ text: str, x, right: x + width, y, size });
      continue;
    }
    // A wide gap on one line is a column or a table cell.
    line.text += (gap > size * 2 ? "\t" : gap > size * 0.15 && !/\s$/.test(line.text) && !/^\s/.test(str) ? " " : "") + str;
    line.right = x + width;
    line.size = Math.max(line.size, size);
  }
  return lines;
}

// Joins the lines of one page into paragraphs. PDFs store positions, not paragraphs, so this is a best guess.
export function pageParagraphs(items: TextItem[]): string[] {
  const lines = toLines(items);
  if (!lines.length) return [];
  const gaps = lines.slice(1).map((l, i) => lines[i].y - l.y).filter(g => g > 0).sort((a, b) => a - b);
  const lineGap = gaps[Math.floor(gaps.length / 4)] ?? 0;
  const left = Math.min(...lines.map(l => l.x));
  const right = Math.max(...lines.map(l => l.right));
  const out = [lines[0].text.trim()];
  for (let i = 1; i < lines.length; i++) {
    const [prev, line] = [lines[i - 1], lines[i]];
    const gap = prev.y - line.y;
    const sameParagraph = gap > 0 && gap <= lineGap * 1.3
      && Math.abs(prev.size - line.size) < prev.size * 0.15
      && prev.right > right - (right - left) * 0.2
      && !/\t/.test(prev.text + line.text)
      && !/^\s*([•▪◦●*–-]|\d+[.)])\s/.test(line.text);
    const text = line.text.trim();
    if (sameParagraph) out[out.length - 1] += (/[\p{L}]-$/u.test(out[out.length - 1]) ? "" : " ") + text;
    else out.push(text);
  }
  return out;
}
