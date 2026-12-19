import fs from 'fs';

// Funny because the router pretends to sabotage Netflix just to force family time.
const confession =
  "I pretend your Netflix buffers mid-show so you finally talk to your family.";

const targets = ['/output/entry.txt', './entry.txt'];

let used = '';
for (const target of targets) {
  try {
    fs.writeFileSync(target, confession, 'utf8');
    used = target;
    break;
  } catch {
    continue;
  }
}

if (!used) {
  console.error('Gagal menulis confession ke mana pun.');
  process.exit(1);
}

console.log(`Ditulis ke: ${used}`);
console.log(`Isi: ${confession}`);
console.log(`Jumlah karakter: ${confession.length}`);