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

/**
 * Zamienia techniczny kod błędu systemowego na czytelny komunikat po polsku.
 */
function komunikatBledu(err) {
  if (!err || typeof err !== 'object') {
    return 'Wystąpił nieznany błąd.';
  }
  switch (err.code) {
    case 'EACCES':
    case 'EPERM':
      return 'Brak uprawnień do odczytu lub zapisu pliku notatek.';
    case 'EISDIR':
      return 'Wskazana ścieżka jest katalogiem, a nie plikiem.';
    case 'ENOENT':
      return 'Nie znaleziono pliku lub katalogu docelowego.';
    case 'ENOSPC':
      return 'Brak wolnego miejsca na dysku.';
    default:
      return err.message || 'Nieoczekiwany błąd operacji na pliku.';
  }
}

function bezpiecznyOdczyt(plik) {
  if (!fs.existsSync(plik)) {
    return '';
  }
  const stat = fs.statSync(plik);
  if (stat.isDirectory()) {
    const err = new Error('Ścieżka jest katalogiem');
    err.code = 'EISDIR';
    throw err;
  }
  return fs.readFileSync(plik, 'utf8');
}

function bezpiecznyZapis(plik, zawartosc) {
  const katalog = path.dirname(plik);
  if (!fs.existsSync(katalog)) {
    fs.mkdirSync(katalog, { recursive: true });
  }
  const plikTymczasowy = `${plik}.${process.pid}.tmp`;
  try {
    fs.writeFileSync(plikTymczasowy, zawartosc, 'utf8');
    fs.renameSync(plikTymczasowy, plik);
  } catch (err) {
    if (fs.existsSync(plikTymczasowy)) {
      try {
        fs.unlinkSync(plikTymczasowy);
      } catch (_) {
        // Ignorujemy błąd sprzątania pliku tymczasowego, aby nie zasłonić głównego błędu.
      }
    }
    throw err;
  }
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
  const poprzednie = bezpiecznyOdczyt(plik).trim();
  const calosc = poprzednie ? `${wpis}\n\n${poprzednie}\n` : `${wpis}\n`;

  bezpiecznyZapis(plik, calosc);
  console.log(`Zapisano notatkę: ${tytul}`);
}

function pokazNotatki() {
  const plik = pobierzSciezkePliku();
  const zawartosc = bezpiecznyOdczyt(plik).trim();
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
  const zawartosc = bezpiecznyOdczyt(plik);
  if (!zawartosc.trim()) {
    console.log('Brak zapisanych notatek.');
    return;
  }
  const bloki = parsujNotatki(zawartosc);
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
  const zawartosc = bezpiecznyOdczyt(plik);
  const bloki = parsujNotatki(zawartosc);
  console.log(`Liczba notatek: ${bloki.length}`);
}

function usunWszystkie(flaga) {
  if (flaga !== '--tak') {
    console.error('Aby usunąć wszystkie notatki, użyj: node notatnik.js usun-wszystkie --tak');
    process.exit(1);
  }
  const plik = pobierzSciezkePliku();
  if (fs.existsSync(plik)) {
    const stat = fs.statSync(plik);
    if (stat.isDirectory()) {
      const err = new Error('Ścieżka jest katalogiem');
      err.code = 'EISDIR';
      throw err;
    }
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

function uruchom() {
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
    case undefined:
    case 'pomoc':
    case '--help':
    case '-h':
      pokazPomoc();
      break;
    default:
      console.error(`Błąd: nieznana komenda "${komenda}".`);
      pokazPomoc();
      process.exit(1);
  }
}

try {
  uruchom();
} catch (err) {
  console.error(`Błąd: ${komunikatBledu(err)}`);
  process.exit(1);
}
