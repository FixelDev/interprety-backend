### Pierwsze uruchomienie aplikacji
   1. Pobierz zależności poleceniem `npm install`.
   2. Skopiuj plik `.env.example` i zmień jego nazwę na `.env`. Ustaw wartości danych dostępowych.
   3. Uruchom kontener w Dockerze, wpisując `docker compose up -d` w głównym katalogu projektu.
   4. Wygeneruj pliki klienta Prismy poleceniem `npx prisma generate`, a następnie utwórz strukturę tabel w bazie danych poleceniem `npx prisma migrate deploy`.
   5. Uzupełnij bazę danych słownikowymi i przykładowymi danymi wykonując polecenie `npm run db:seed`.
   6. Uruchom aplikację poleceniem `npm start`. 

### Testowanie aplikacji
   1. Uruchom kontener w Dockerze, wpisując `docker compose up -d` w głównym katalogu projektu.
2. Wydaj polecenie `npm run test`.