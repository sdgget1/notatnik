const fs = require('fs');
const path = require('path');

const PLIK = path.join(__dirname, 'notatki.txt');
const tekst = process.argv.slice(2).join(' ');

if (!tekst) {
  console.log('Uzycie: node notatnik.js <tresc notatki>');
  process.exit(0);
}

fs.appendFileSync(PLIK, tekst + '\n');
console.log('Zapisano notatke.');
