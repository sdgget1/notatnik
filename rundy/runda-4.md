# Runda 4

## Prośba (prompt)
```text
Ustal dokładny format zapisu i wyświetlania notatek: każda notatka ma nagłówek ## [YYYY-MM-DD HH:MM] Tytuł, pod spodem treść oraz separator --- (pusta linia przed i po). Komenda dodaj "<tytuł>" "<treść>" przyjmuje tytuł i treść (jeśli podano tylko jeden argument, traktuj go jako treść z domyślnym tytułem Notatka), a pokaz wyświetla wszystkie notatki w tym formacie, najnowsza na górze. Dodaj też komendę usun-wszystkie z flagą --tak.
```

## Wynik pracy agenta
Wprowadzono funkcje `formatujNotatke`, `dodajNotatke`, `pokazNotatki` oraz `usunWszystkie`. Każda notatka zapisywana jest w formacie:

```markdown
## [YYYY-MM-DD HH:MM] Tytuł
Treść notatki

---
```

Nowe wpisy są wstawiane na początku pliku `notatki.txt`, oddzielone podwójnym znakiem nowej linii od poprzednich wpisów.

## Przegląd przed przyjęciem (czytanie zmian)
- Format z rundy 4 jest spójny i czytelny zarówno w pliku, jak i na wyjściu konsoli.
- Polskie znaki (UTF-8), kolejność „najnowsza na górze” oraz zachowanie wszystkich wpisów powyżej 5. zapisu działają poprawnie.
- Wciąż brakuje dopracowanej obsługi błędów systemowych (np. brak uprawnień do zapisu, uszkodzony plik, ścieżka będąca katalogiem) oraz obsługi znaków specjalnych / trybu interaktywnego.
