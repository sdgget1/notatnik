const fs = require('fs');
const path = require('path');

const SEPARATOR = '---';

function pobierzSciezkePliku() {
  return process.env.NOTATNIK_PLIK
    ? path.resolve(process.env.NOTATNIK_PLIK)
    : path.join(__dirname, 'notatki.txt');
}

function formatujDate(data = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${data.getFullYear()}-${pad(data.getMonth() + 1)}-${pad(data.getDate())} ${pad(data.getHours())}:${pad(data.getMinutes())}`;
}

function formatujNotatke(tytul, tresc, data = new Date()) {
  return `## [${formatujDate(data)}] ${tytul}\n${tresc}\n\n${SEPARATOR}`;
}

function parsujNotatki(zawartosc) {
  if (!zawartosc || !zawartosc.trim()) {
    return [];
  }
  return zawartosc
    .split(/\r?\n\s*---\s*(?:\r?\n|$)/)
    .map((blok) => blok.trim())
    .filter(Boolean);
}

function dodajNotatke(arg1, arg2) {
  let tytul = 'Notatka';
  let tresc = '';

  if (arg1 !== undefined && arg2 !== undefined) {
    tytul = String(arg1).trim() || 'Notatka';
    tresc = String(arg2).trim();
  } else if (arg1 !== undefined) {
    tresc = String(arg1).trim();
  }

  if (!tresc) {
    console.error('Błąd: treść notatki nie może być pusta.');
    process.exit(1);
  }

  const plik = pobierzSciezkePliku();
  const wpis = formatujNotatke(tytul, tresc);
  const poprzednie = fs.existsSync(plik) ? fs.readFileSync(plik, 'utf8').trim() : '';
  const calosc = poprzednie ? `${wpis}\n\n${poprzednie}\n` : `${wpis}\n`;

  fs.writeFileSync(plik, calosc, 'utf8');
  console.log(`Zapisano notatkę: ${tytul}`);
}

function pokazNotatki() {
  const plik = pobierzSciezkePliku();
  if (!fs.existsSync(plik)) {
    console.log('Brak zapisanych notatek.');
    return;
  }
  const zawartosc = fs.readFileSync(plik, 'utf8').trim();
  if (!zawartosc) {
    console.log('Brak zapisanych notatek.');
    return;
  }
  console.log(zawartosc);
}

function szukajNotatek(fraza) {
  const szukana = (fraza || '').trim().toLocaleLowerCase('pl-PL');
  if (!szukana) {
    console.error('Błąd: podaj szukaną frazę.');
    process.exit(1);
  }
  const plik = pobierzSciezkePliku();
  if (!fs.existsSync(plik)) {
    console.log('Brak zapisanych notatek.');
    return;
  }
  const bloki = parsujNotatki(fs.readFileSync(plik, 'utf8'));
  const dopasowane = bloki.filter((blok) =>
    blok.toLocaleLowerCase('pl-PL').includes(szukana)
  );
  if (dopasowane.length === 0) {
    console.log(`Brak notatek pasujących do frazy: "${fraza}".`);
    return;
  }
  console.log(dopasowane.map((b) => `${b}\n\n${SEPARATOR}`).join('\n\n'));
}

function liczbaNotatek() {
  const plik = pobierzSciezkePliku();
  if (!fs.existsSync(plik)) {
    console.log('Liczba notatek: 0');
    return;
  }
  const bloki = parsujNotatki(fs.readFileSync(plik, 'utf8'));
  console.log(`Liczba notatek: ${bloki.length}`);
}

function usunWszystkie(flaga) {
  if (flaga !== '--tak') {
    console.error('Aby usunąć wszystkie notatki, użyj: node notatnik.js usun-wszystkie --tak');
    process.exit(1);
  }
  const plik = pobierzSciezkePliku();
  if (fs.existsSync(plik)) {
    fs.unlinkSync(plik);
  }
  console.log('Usunięto wszystkie notatki.');
}

function pokazPomoc() {
  console.log('Użycie:');
  console.log('  node notatnik.js dodaj "Tytuł" "Treść"');
  console.log('  node notatnik.js dodaj "Treść"');
  console.log('  node notatnik.js pokaz');
  console.log('  node notatnik.js szukaj "fraza"');
  console.log('  node notatnik.js liczba');
  console.log('  node notatnik.js usun-wszystkie --tak');
}

const [, , komenda, ...reszta] = process.argv;

switch (komenda) {
  case 'dodaj':
    dodajNotatke(reszta[0], reszta[1]);
    break;
  case 'pokaz':
    pokazNotatki();
    break;
  case 'szukaj':
    szukajNotatek(reszta.join(' '));
    break;
  case 'liczba':
    liczbaNotatek();
    break;
  case 'usun-wszystkie':
    usunWszystkie(reszta[0]);
    break;
  default:
    pokazPomoc();
    break;
}
