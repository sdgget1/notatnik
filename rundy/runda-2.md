# Runda 2

## Prośba (prompt)
```text
Rozbuduj notatnik w notatnik.js: dodaj obsługę komend dodaj i pokaz, zapisuj datę i godzinę przy każdej notatce oraz zadbaj o polskie znaki (UTF-8) w pliku i w konsoli.
```

## Wynik pracy agenta
Dodano obsługę komend `dodaj` i `pokaz`, funkcję `formatujDate()` zwracającą znacznik czasu `YYYY-MM-DD HH:MM` oraz jawne kodowanie `'utf8'` w `fs.appendFileSync` i `fs.readFileSync`.

```js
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
  const wpis = `[${formatujDate()}] ${tekst}\n`;
  fs.appendFileSync(PLIK, wpis, 'utf8');
  console.log('Zapisano notatkę.');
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
```

## Przegląd przed przyjęciem (czytanie zmian)
- Polskie znaki są obsługiwane w zapisie i odczycie UTF-8.
- Wciąż jednak nowe notatki dopisywane są na końcu pliku (`appendFileSync`), więc najnowsza notatka ląduje na dole zamiast na górze.
- Brak też limitu lub ustrukturyzowanego formatu wielolinijkowego oraz obsługi błędów I/O.
