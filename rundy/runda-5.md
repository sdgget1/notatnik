# Runda 5 (prośba poprawiona przez model)

## Jak model poprawił prośbę
Na podstawie zaleceń dokumentacji Google Gemini Prompting Strategies zastosowano strukturę z tagami (`<context>`, `<instructions>`, `<examples>`, `<constraints>`) oraz konkretny przykład formatu wejścia/wyjścia (few-shot), zamiast opisowego akapitu.

## Prośba poprawiona przez model (prompt)
```xml
<context>
Pracujesz nad aplikacją CLI notatnik.js w Node.js (bez zewnętrznych bibliotek).
Domyślny plik zapisu to notatki.txt, z możliwością nadpisania przez zmienną środowiskową NOTATNIK_PLIK.
</context>

<instructions>
1. Zachowaj dokładny format z Rundy 4 oraz kolejność „najnowsza na górze”.
2. Dodaj komendę `szukaj "<fraza>"` (ignorującą wielkość liter w języku polskim, `pl-PL`) oraz `liczba` (zwracającą liczbę zapisanych notatek).
3. Dodaj obsługę zmiennej `NOTATNIK_PLIK`.
</instructions>

<examples>
Wejście:
node notatnik.js dodaj "Zakupy" "Mleko, chleb i żółty ser"

Oczekiwany wpis na samej górze pliku:
## [2026-12-10 09:56] Zakupy
Mleko, chleb i żółty ser

---
</examples>

<constraints>
- Pełne kodowanie UTF-8 dla polskich znaków (ąęćłńóśźżĄĘĆŁŃÓŚŹŻ).
- Żadna notatka nie może zginąć po 5., 10. ani kolejnych zapisach.
</constraints>
```

## Wynik pracy agenta
- Wydzielono `pobierzSciezkePliku()` obsługującą `NOTATNIK_PLIK`.
- Dodano parser bloków `parsujNotatki()` oraz komendy `szukaj` (z `toLocaleLowerCase('pl-PL')`) i `liczba`.
- Zachowano dokładnie format z Rundy 4 i kolejność „najnowsza na górze”.

## Przegląd przed przyjęciem (czytanie zmian)
- Strukturalny prompt z przykładami wyeliminował niejasności dotyczące odstępów przy separatorze `---` i zachowania wieloliniowych wpisów podczas wyszukiwania.
- Kolejnym krokiem jest blok „Własną ręką: obsługa błędu”, aby aplikacja nigdy nie kończyła się nieobsłużonym wyjątkiem przy problemach z plikiem lub uprawnieniami.
