# Aldate

Small primary. Parents read the notices and tell the office when a child is staying home. The paper book in the foyer is still the paper book.

![Landing](docs/landing.png)

Notices:

![Notices](docs/notices.png)

On the phone:

![Phone](docs/mobile.png)

## Run

```
cp .env.example apps/web/.env.local
cd apps/web && npm install && npm run dev
```

```
cd apps/mobile
flutter pub get
flutter run --dart-define=SUPABASE_URL=... --dart-define=SUPABASE_ANON_KEY=...
```

- `lena@aldate.test` / `aldate-lena` — parent
- `office@aldate.test` / `aldate-office` — staff
