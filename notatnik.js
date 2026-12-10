const fs = require('fs');
const path = require('path');

const PLIK = path.join(__dirname, 'notatki.txt');
const [, , komenda, ...reszta] = process.argv;

function formatujDate(data = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${data.getFullYear()}-${pad(data.getMonth() + 1)}-${pad(data.getDate())} ${pad(data.getHours())}:${pad(data.getMinutes())}`;
}

if (komenda === 'dodaj') {
  const tekst = reszta.join(' ').trim();
  if (!tekst) {
    console.log('Podaj treść notatki.');
    process.exit(1);
  }
  const wpis = `[${formatujDate()}] ${tekst}`;
  const poprzednie = fs.existsSync(PLIK) ? fs.readFileSync(PLIK, 'utf8').trimEnd() : '';
  const calosc = poprzednie ? `${wpis}\n${poprzednie}\n` : `${wpis}\n`;
  fs.writeFileSync(PLIK, calosc, 'utf8');
  console.log('Zapisano notatkę na górze listy.');
} else if (komenda === 'pokaz') {
  if (!fs.existsSync(PLIK)) {
    console.log('Brak zapisanych notatek.');
    process.exit(0);
  }
  const zawartosc = fs.readFileSync(PLIK, 'utf8');
  console.log(zawartosc.trimEnd());
} else {
  console.log('Użycie: node notatnik.js <dodaj "treść" | pokaz>');
}
