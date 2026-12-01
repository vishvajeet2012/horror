// Scans Mixkit free sound-effect category pages and prints id | duration | title.
// Usage: node tools/mixkit-catalog.mjs horror scary door ...  > catalog.txt
const cats = process.argv.slice(2);
const seen = new Set();

async function page(cat, n) {
  const url = `https://mixkit.co/free-sound-effects/${cat}/${n > 1 ? `?page=${n}` : ''}`;
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!res.ok) return null;
  const html = await res.text();
  const items = [];
  const re = /data-audio-player-item-id-value="(\d+)"[\s\S]*?item-grid-card__title">\s*([^<]+?)\s*<\/h2>[\s\S]*?(\d+:\d\d)/g;
  let m;
  while ((m = re.exec(html))) items.push({ id: m[1], title: m[2].replace(/&#39;/g, "'").replace(/&amp;/g, '&'), dur: m[3] });
  return items;
}

for (const cat of cats) {
  for (let n = 1; n <= 3; n++) {
    const items = await page(cat, n);
    if (!items || items.length === 0) { if (n === 1) console.log(`## ${cat}: (not found)`); break; }
    if (n === 1) console.log(`## ${cat}`);
    for (const it of items) {
      if (seen.has(it.id)) continue;
      seen.add(it.id);
      console.log(`${it.id}\t${it.dur}\t${it.title}`);
    }
  }
}
