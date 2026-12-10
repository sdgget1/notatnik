const assert = require('assert');
const { execFileSync, spawnSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const tymczasowyKatalog = fs.mkdtempSync(path.join(os.tmpdir(), 'notatnik-test-'));
const plikNotatek = path.join(tymczasowyKatalog, 'notatki.txt');
const skrypt = path.join(__dirname, 'notatnik.js');

function uruchom(args, envExtra = {}) {
  return spawnSync(process.execPath, [skrypt, ...args], {
    encoding: 'utf8',
    env: { ...process.env, NOTATNIK_PLIK: plikNotatek, ...envExtra },
  });
}

try {
  // 1. Odczyt przed pierwszym zapisem
  let res = uruchom(['pokaz']);
  assert.strictEqual(res.status, 0);
  assert.match(res.stdout, /Brak zapisanych notatek/);

  // 2. Dodanie 7 notatek z polskimi znakami (nic nie ginie po 5. zapisie)
  const polskieZnaki = 'Zażółć gęślą jaźń — ĄĘĆŁŃÓŚŹŻ ąęćłńóśźż';
  for (let i = 1; i <= 7; i += 1) {
    res = uruchom(['dodaj', `Notatka ${i}`, `${polskieZnaki} (#${i})`]);
    assert.strictEqual(res.status, 0, `Błąd przy zapisie ${i}: ${res.stderr}`);
  }

  // 3. Sprawdzenie liczby notatek
  res = uruchom(['liczba']);
  assert.strictEqual(res.status, 0);
  assert.match(res.stdout, /Liczba notatek: 7/);

  // 4. Sprawdzenie formatu z Rundy 4, polskich znaków oraz kolejności (najnowsza na górze)
  res = uruchom(['pokaz']);
  assert.strictEqual(res.status, 0);
  const wyjscie = res.stdout;
  assert.ok(wyjscie.includes(polskieZnaki), 'Brak polskich znaków na wyjściu');

  const indeks7 = wyjscie.indexOf('Notatka 7');
  const indeks1 = wyjscie.indexOf('Notatka 1');
  assert.ok(indeks7 !== -1 && indeks1 !== -1, 'Brak którejś notatki po 7 zapisach');
  assert.ok(indeks7 < indeks1, 'Najnowsza notatka (7) powinna być nad najstarszą (1)');

  for (let i = 1; i <= 7; i += 1) {
    assert.ok(wyjscie.includes(`Notatka ${i}`), `Zaginęła notatka ${i}`);
  }
  assert.match(wyjscie, /^## \[\d{4}-\d{2}-\d{2} \d{2}:\d{2}\] Notatka 7\r?\n/);
  assert.ok(wyjscie.includes('\n---\n') || wyjscie.trimEnd().endsWith('---'));

  // 5. Wyszukiwanie z polskimi znakami (wielkość liter ignorowana)
  res = uruchom(['szukaj', 'GĘŚLĄ']);
  assert.strictEqual(res.status, 0);
  assert.ok(res.stdout.includes('Notatka 7'));

  // 6. Obsługa błędów: pusta treść
  res = uruchom(['dodaj', '   ']);
  assert.notStrictEqual(res.status, 0);
  assert.match(res.stderr, /Błąd:/);

  // 7. Obsługa błędów: nieznana komenda
  res = uruchom(['nieznana-komenda']);
  assert.notStrictEqual(res.status, 0);
  assert.match(res.stderr, /nieznana komenda/);

  // 8. Obsługa błędów: ścieżka jest katalogiem (EISDIR)
  res = uruchom(['pokaz'], { NOTATNIK_PLIK: tymczasowyKatalog });
  assert.notStrictEqual(res.status, 0);
  assert.match(res.stderr, /katalogiem/);

  // 9. Usunięcie wszystkich notatek wymaga flagi --tak
  res = uruchom(['usun-wszystkie']);
  assert.notStrictEqual(res.status, 0);
  res = uruchom(['usun-wszystkie', '--tak']);
  assert.strictEqual(res.status, 0);
  assert.strictEqual(fs.existsSync(plikNotatek), false);

  console.log('Wszystkie testy przeszły pomyślnie (9/9).');
} finally {
  fs.rmSync(tymczasowyKatalog, { recursive: true, force: true });
}
