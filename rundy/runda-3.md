# Runda 3

## Prośba (prompt)
```text
Zmień kolejność tak, aby najnowsza notatka zawsze była na górze (zarówno w pliku notatki.txt, jak i przy wyświetlaniu komendą pokaz). Upewnij się też, że przy kolejnym dopisywaniu żadna wcześniejsza notatka nie ginie, nawet po 5, 10 czy więcej zapisach.
```

## Wynik pracy agenta
Zastąpiono `fs.appendFileSync` odczytem istniejącej zawartości pliku i dopisaniem nowego wpisu na samym początku (`wpis + "\n" + poprzednie`), dzięki czemu najnowsza notatka znajduje się na górze, a wszystkie wcześniejsze wpisy są zachowywane bez żadnego limitu liczby zapisów.

```js
  const wpis = `[${formatujDate()}] ${tekst}`;
  const poprzednie = fs.existsSync(PLIK) ? fs.readFileSync(PLIK, 'utf8').trimEnd() : '';
  const calosc = poprzednie ? `${wpis}\n${poprzednie}\n` : `${wpis}\n`;
  fs.writeFileSync(PLIK, calosc, 'utf8');
```

## Przegląd przed przyjęciem (czytanie zmian)
- Kolejność jest poprawna: najnowszy wpis trafia na pierwszą linię pliku i wyświetla się jako pierwszy przy `pokaz`.
- Wszystkie starsze notatki są dołączane poniżej — nic nie ginie po 5. ani kolejnym zapisie.
- Format wpisu to nadal pojedyncza linia; brak jeszcze tytułu, separatora sekcji ani przejrzystego formatu wielolinijkowego.
