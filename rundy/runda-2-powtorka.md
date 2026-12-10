# Runda 2 — powtórka (bez zmian w prośbie)

## Prośba (prompt)
```text
Rozbuduj notatnik w notatnik.js: dodaj obsługę komend dodaj i pokaz, zapisuj datę i godzinę przy każdej notatce oraz zadbaj o polskie znaki (UTF-8) w pliku i w konsoli.
```

## Wynik drugiego uruchomienia tej samej prośby
Poniżej znajduje się dosłowny wynik wygenerowany w niezależnym uruchomieniu tej samej prośby:

```javascript
const fs = require('fs');
const path = require('path');

const PLIK = path.join(__dirname, 'notatki.txt');
const [, , komenda, ...reszta] = process.argv;

function formatujDate(data = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  const rok = data.getFullYear();
  const miesiac = pad(data.getMonth() + 1);
  const dzien = pad(data.getDate());
  const godzina = pad(data.getHours());
  const minuta = pad(data.getMinutes());
  const sekunda = pad(data.getSeconds());
  return `${rok}-${miesiac}-${dzien} ${godzina}:${minuta}:${sekunda}`;
}

if (komenda === 'dodaj') {
  const tekst = reszta.join(' ').trim();
  if (!tekst) {
    console.error('Błąd: podaj treść notatki, np. node notatnik.js dodaj "Kupić mleko"');
    process.exit(1);
  }
  const wpis = `[${formatujDate()}] ${tekst}\n`;
  fs.appendFileSync(PLIK, wpis, 'utf8');
  console.log('Zapisano notatkę:', wpis.trimEnd());
} else if (komenda === 'pokaz') {
  if (!fs.existsSync(PLIK)) {
    console.log('Brak zapisanych notatek.');
    process.exit(0);
  }
  const zawartosc = fs.readFileSync(PLIK, 'utf8').trimEnd();
  if (!zawartosc) {
    console.log('Plik z notatkami jest pusty.');
  } else {
    console.log(zawartosc);
  }
} else {
  console.log('Użycie:');
  console.log('  node notatnik.js dodaj "Treść notatki"');
  console.log('  node notatnik.js pokaz');
}
```
