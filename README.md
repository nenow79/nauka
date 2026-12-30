# Nauka

## Instalacja na rajko.cloud

Rozpakuj nauka.zip w katalogu wskazanym przez dyrektywę root dla rajko.cloud. Archiwum zawiera folder nauka. Po rozpakowaniu plik główny ma ścieżkę <root>/nauka/index.html. Otwórz https://rajko.cloud/nauka/.

Przy standardowej konfiguracji plików statycznych Nginx wystarczy skopiować folder. Jeśli strona główna przechwytuje wszystkie ścieżki, można dodać w istniejącym bloku server poniższy fragment, przy założeniu że root jest ustawiony na poziomie server.

```nginx
location = /nauka { return 301 /nauka/; }
location ^~ /nauka/ {
    index index.html;
    try_files $uri $uri/ =404;
}
```

Nginx powinien wczytywać mime.types, aby moduły JS otrzymały poprawny typ MIME. Po zmianie konfiguracji wykonaj `sudo nginx -t && sudo systemctl reload nginx`.

Do lokalnego podglądu uruchom w katalogu projektu `python3 -m http.server 8000 --bind 127.0.0.1 --directory nauka` i otwórz http://127.0.0.1:8000/. Moduły wymagają HTTP lub HTTPS.

Punkty są doliczane po każdej poprawnej odpowiedzi, także w przerwanej rundzie. Dane zapisują się w localStorage dla danej klasy i przeglądarki. Usunięcie danych witryny kasuje wyniki. Profile służą do zabawy na wspólnym urządzeniu.

## Nowy temat

Utwórz np. plik nauka/klasy/1/parzyste.js.

```js
import { choice, numbers, shuffle } from '../../helpers.js'

export default {
  id: 'parzyste',
  title: 'Liczby parzyste',
  theme: 'mint',
  icon: 'calculator',
  limits: [10, 20],
  create({ count, limit }) {
    return shuffle(numbers(limit)).slice(0, count).map(n =>
      choice('Czy to liczba parzysta?', n, n % 2 ? 'Nie' : 'Tak', ['Tak', 'Nie'])
    )
  }
}
```

W nauka/klasy/1/index.js dodaj `import parzyste from './parzyste.js'` i dopisz `parzyste` do tablicy topics. Kolejność tablicy ustala kolejność kart.

- Dostępne kolory to pink, yellow i mint. Ikony to letters, temple i calculator. Bez ikony pojawi się gwiazdka.
- Pole limits jest opcjonalne. Wspólny wybór zakresu dotyczy tematów, które obsługują wybraną wartość. Pozostałe użyją pierwszego własnego zakresu.
- create otrzymuje żądaną długość rundy i zakres. Zwraca tablicę zadań. Każde ma pole prompt z poleceniem, opcjonalne display z treścią, tablicę choices z odpowiedziami i równoległą tablicę correct z wartościami logicznymi. Dla wielokrotnego wyboru dodaj multiple ustawione na true. Przykład znajduje się w samogloski.js.
- Treść modułów trafia do HTML. Używaj zaufanych danych lokalnych. Nowy sposób interakcji, np. pisanie odręczne, wymaga rozszerzenia widoku w app.js.

## Nowa klasa

Utwórz nauka/klasy/2/index.js i zaimportuj tematy z własnego folderu lub wykorzystaj istniejące moduły.

```js
import dzialania from '../1/dzialania.js'

export default { id: '2', title: 'Klasa 2', topics: [dzialania] }
```

W nauka/klasy/index.js dodaj `import druga from './2/index.js'` i zmień eksport na `export default [pierwsza, druga]`. Wybór klasy pojawi się automatycznie. Zachowaj unikalne, stałe identyfikatory klas, bo od nich zależy zapis wyników.

Test generatorów uruchom poleceniem `node test.mjs` w katalogu projektu z Node.js 24.
