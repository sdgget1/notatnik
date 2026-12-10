# Runda 1

## Prośba (prompt)
```text
Napisz prosty notatnik w Node.js, który zapisuje notatkę do pliku notatki.txt.
```

## Wynik pracy agenta
Utworzono bazową wersję `notatnik.js`, która pobiera treść notatki z argumentów wiersza poleceń i dopisuje ją na końcu pliku `notatki.txt` za pomocą `fs.appendFileSync`.

```js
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
```

## Przegląd przed przyjęciem (czytanie zmian)
- Kod jest bardzo prosty i działa jako punkt wyjścia, ale brakuje mu:
  - odczytu zapisanych notatek,
  - jawnego kodowania UTF-8 dla polskich znaków w konsoli i pliku,
  - kolejności „najnowsza na górze” (dopisuje na końcu),
  - obsługi błędów zapisu i ustrukturyzowanego formatu.
