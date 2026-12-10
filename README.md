# Notatnik (cztery rundy próśb)

Prosty notatnik CLI w Node.js stworzony w ramach zadania „Notatnik i cztery rundy próśb”.

## Wymagania spełnione przez notatnik
- **Format z rundy 4**: każda notatka ma nagłówek `## [YYYY-MM-DD HH:MM] Tytuł`, treść poniżej oraz separator `---`.
- **Polskie znaki (UTF-8)**: pełna obsługa znaków `ąęćłńóśźżĄĘĆŁŃÓŚŹŻ` przy zapisie, odczycie i wyszukiwaniu (`pl-PL`).
- **Najnowsza notatka na górze**: nowe wpisy trafiają zawsze na początek pliku `notatki.txt` i wyświetlają się jako pierwsze.
- **Nic nie ginie po piątym zapisie**: brak limitu liczby wpisów; atomowy zapis przez plik tymczasowy chroni wcześniejsze notatki (zweryfikowane dla 7 kolejnych zapisów).
- **Własną ręką: obsługa błędu**: walidacja pustej treści i nieznanych komend, bezpieczny zapis przez plik tymczasowy, wykrywanie ścieżki będącej katalogiem (`EISDIR`) i czytelne komunikaty błędów po polsku.

## Uruchomienie i testy

```bash
node notatnik.js dodaj "Zakupy" "Mleko, chleb i żółty ser"
node notatnik.js dodaj "Krótka notatka z domyślnym tytułem"
node notatnik.js pokaz
node notatnik.js szukaj "żółty"
node notatnik.js liczba
node notatnik.js usun-wszystkie --tak
```

Ścieżkę pliku można nadpisać zmienną środowiskową `NOTATNIK_PLIK`.

Testy automatyczne (9 przypadków, w tym polskie znaki, 7 zapisów, format z rundy 4 i obsługa błędów):

```bash
node test.js
```

## Historia rund w repozytorium
Każda runda ma własny commit oraz zapis przebiegu w katalogu `rundy/`:
- [rundy/runda-1.md](rundy/runda-1.md) — podstawowy zapis do `notatki.txt`.
- [rundy/runda-2.md](rundy/runda-2.md) — komendy `dodaj` i `pokaz`, data/godzina oraz UTF-8.
- [rundy/runda-3.md](rundy/runda-3.md) — najnowsza notatka na górze, brak utraty danych po wielu zapisach.
- [rundy/runda-4.md](rundy/runda-4.md) — dokładny format z nagłówkiem `## [YYYY-MM-DD HH:MM] Tytuł` i separatorem `---`.
- [rundy/runda-5.md](rundy/runda-5.md) — prośba poprawiona przez model (dodanie `szukaj`, `liczba` i `NOTATNIK_PLIK`).

## Powtórzenie jednej rundy (`rundy/runda-2-powtorka.md`)
Runda 2 została uruchomiona drugi raz bez żadnej zmiany w prośbie, a jej wynik zapisano w [rundy/runda-2-powtorka.md](rundy/runda-2-powtorka.md).

**Co się różni między `runda-2.md` a `runda-2-powtorka.md`:**
- Format znacznika czasu: `YYYY-MM-DD HH:MM` w pierwszym uruchomieniu vs `YYYY-MM-DD HH:MM:SS` (z sekundami) w powtórce.
- Obsługa pustej treści: `console.log('Podaj treść notatki.')` vs `console.error` z przykładem użycia.
- Zachowanie `pokaz` dla pustego pliku: wypisanie pustego tekstu vs jawny komunikat `Plik z notatkami jest pusty.`.
- Komunikat po zapisie i pomoc: krótki komunikat `Zapisano notatkę.` i jednoliniowe użycie vs wypisanie zapisanego wpisu i wielolinijkowa instrukcja.

Znaczna część drobnych różnic w nazewnictwie, formacie daty i treści komunikatów między rundami 1–4 mogła wynikać właśnie z tego samego zjawiska niedeterministycznego (probabilistycznego) generowania odpowiedzi przez model, podczas gdy główne zmiany funkcjonalne były skutkiem doprecyzowania wymagań w kolejnych prośbach.

## Rada z dokumentacji producenta modelu (Google Gemini)
- **Źródło**: [Gemini API — Prompt design strategies](https://ai.google.dev/gemini-api/docs/prompting-strategies)
- **Data odczytania**: 2026-12-10
- **Wybrana rada (nieomawiana wcześniej na lekcji)**: **Strukturyzowanie promptu tagami formatującymi (np. `<context>`, `<instructions>`, `<examples>`, `<constraints>`) oraz podanie konkretnego przykładu wejścia/wyjścia (few-shot)** zamiast jednego ciągłego akapitu opisu.

Zastosowanie struktury tagów XML i konkretnego przykładu wejścia/wyjścia w rundzie 5 sprawiło, że notatnik zachował dokładny format nagłówka, odstępów oraz separatora `---` z rundy 4 bez żadnych rozbieżności przy dodaniu wyszukiwania i zmiennej `NOTATNIK_PLIK`.
