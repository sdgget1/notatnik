const fs = require('fs');
const path = require('path');

const PLIK = path.join(__dirname, 'notatki.txt');
const SEPARATOR = '---';

function formatujDate(data = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${data.getFullYear()}-${pad(data.getMonth() + 1)}-${pad(data.getDate())} ${pad(data.getHours())}:${pad(data.getMinutes())}`;
}

function formatujNotatke(tytul, tresc, data = new Date()) {
  return `## [${formatujDate(data)}] ${tytul}\n${tresc}\n\n${SEPARATOR}`;
}

function dodajNotatke(arg1, arg2) {
  let tytul = 'Notatka';
  let tresc = '';

  if (arg1 && arg2) {
    tytul = arg1.trim();
    tresc = arg2.trim();
  } else if (arg1) {
    tresc = arg1.trim();
  }

  if (!tresc) {
    console.log('Podaj treść notatki.');
    process.exit(1);
  }

  const wpis = formatujNotatke(tytul, tresc);
  const poprzednie = fs.existsSync(PLIK) ? fs.readFileSync(PLIK, 'utf8').trim() : '';
  const calosc = poprzednie ? `${wpis}\n\n${poprzednie}\n` : `${wpis}\n`;
  fs.writeFileSync(PLIK, calosc, 'utf8');
  console.log(`Zapisano notatkę: ${tytul}`);
}

function pokazNotatki() {
  if (!fs.existsSync(PLIK)) {
    console.log('Brak zapisanych notatek.');
    return;
  }
  const zawartosc = fs.readFileSync(PLIK, 'utf8').trim();
  if (!zawartosc) {
    console.log('Brak zapisanych notatek.');
    return;
  }
  console.log(zawartosc);
}

function usunWszystkie(flaga) {
  if (flaga !== '--tak') {
    console.log('Aby usunąć wszystkie notatki, użyj: node notatnik.js usun-wszystkie --tak');
    process.exit(1);
  }
  if (fs.existsSync(PLIK)) {
    fs.unlinkSync(PLIK);
  }
  console.log('Usunięto wszystkie notatki.');
}

const [, , komenda, ...reszta] = process.argv;

if (komenda === 'dodaj') {
  dodajNotatke(reszta[0], reszta[1]);
} else if (komenda === 'pokaz') {
  pokazNotatki();
} else if (komenda === 'usun-wszystkie') {
  usunWszystkie(reszta[0]);
} else {
  console.log('Użycie:');
  console.log('  node notatnik.js dodaj "Tytuł" "Treść"');
  console.log('  node notatnik.js dodaj "Treść"');
  console.log('  node notatnik.js pokaz');
  console.log('  node notatnik.js usun-wszystkie --tak');
}
