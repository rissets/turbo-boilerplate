# Turbo Boilerplate Usage Guide

Panduan ini menjelaskan cara menggunakan boilerplate Turborepo untuk Django REST API, Next.js web/PWA, Expo mobile, Docker Compose, testing, dan environment deployment.

## 1. Ringkasan stack

### Backend

- Django 5.2 dengan konfigurasi environment terpisah: `dev`, `testing`, `staging`, `production`.
- Django REST Framework untuk API.
- SimpleJWT untuk access/refresh token dan logout blacklist.
- drf-spectacular untuk OpenAPI schema dan Swagger UI.
- Django Unfold untuk admin modern.
- Integrasi admin/support: django-celery-beat, djangoql, django-money, django-constance, django-json-widget, django-import-export, django-simple-history, django-guardian.
- Celery + Redis untuk background task.
- PostgreSQL sebagai database utama.
- MinIO/S3-compatible storage untuk media.
- Mailpit/SMTP untuk email development.

### Web/PWA

- Next.js 15 App Router.
- React 19 + TypeScript.
- Tailwind CSS + shadcn-style UI primitives.
- TanStack Query, Axios, React Hook Form, Zod, Sonner.
- PWA manifest di `apps/web/app/manifest.ts`.

### Mobile architecture

- Expo 56 + React Native 0.85.
- Expo Router.
- TypeScript.
- AsyncStorage untuk token.
- Axios client ke API Django yang sama.
- Entry point iOS, Android, dan mobile web ada di `apps/mobile/`.

## 2. Struktur repository

```text
apps/
  web/                         Next.js web/PWA app
    app/                       Next.js route layer
    features/                  Web feature modules
    shared/                    Web shared utilities/components
  mobile/                      Expo/React Native app
    app/                       Expo Router screens
    features/                  Mobile feature modules
    shared/                    Mobile shared utilities
backend/
  apps/
    accounts/                  Custom user + auth API
    products/                  Sample product domain
    files/                     Media asset model
    audit/                     Audit event model
    notifications/             Async notification tasks
    core/                      Admin/common callbacks
  config/                      Django settings, urls, celery, wsgi/asgi
docs/                          Planning and usage docs
infra/
  docker/                      Backend/frontend/nginx Docker config
  scripts/minio-init/          MinIO bucket bootstrap script
.github/workflows/ci.yml       CI validation
```

Folder root `app/` lama sudah dihapus. Route web sekarang berada di `apps/web/app/`. Mobile berada di `apps/mobile/`.

## 3. Pilih client app saat setup

Template ini mendukung setup dinamis. Secara default repository menyertakan `apps/web` dan `apps/mobile` sebagai pilihan lengkap, tetapi saat mulai project baru user bisa memilih client yang benar-benar dibutuhkan.

### Pilihan setup

```text
pnpm setup:apps       # interaktif: pilih web, mobile, atau both
pnpm setup:web        # hanya Next.js web/PWA, hapus apps/mobile
pnpm setup:mobile     # hanya Expo mobile, hapus apps/web
pnpm setup:both       # pakai web dan mobile
```

Preview tanpa menghapus folder atau mengubah `package.json`:

```text
node scripts/select-apps.mjs web --dry-run
node scripts/select-apps.mjs mobile --dry-run
node scripts/select-apps.mjs both --dry-run
```

Setelah memilih, jalankan:

```text
pnpm install
```

Lalu commit hasil perubahan `package.json`, `pnpm-lock.yaml`, dan folder `apps/`. Selector akan menolak pilihan yang membutuhkan folder template yang sudah dihapus, misalnya memilih `both` setelah `apps/web` atau `apps/mobile` tidak ada.

### Efek tiap pilihan

| Pilihan | Folder client aktif | Cocok untuk | Docker default |
| --- | --- | --- | --- |
| `web` | `apps/web` | Web app, dashboard, PWA | API + web (`pnpm docker:dev`) |
| `mobile` | `apps/mobile` | iOS/Android app dengan Django API | API only (`pnpm docker:dev`) |
| `both` | `apps/web`, `apps/mobile` | Produk web + mobile dari API yang sama | API + web (`pnpm docker:dev`) |

Catatan: Docker Compose tidak menjalankan service web kecuali profile `web` aktif. Jadi setup mobile-only tidak perlu membawa container Next.js.

## 4. Prasyarat lokal

- Node.js 22+
- pnpm 9+
- Python 3.12+ direkomendasikan
- Docker + Docker Compose
- Untuk mobile native:
  - Expo CLI via pnpm script
  - iOS Simulator/Xcode untuk iOS
  - Android Studio/Emulator untuk Android

Aktifkan pnpm melalui Corepack jika perlu:

```text
corepack enable
```

Install JavaScript dependencies:

```text
pnpm install
```

Install backend dependencies lokal:

```text
python -m venv .venv
source .venv/bin/activate
python -m pip install -r backend/requirements/dev.txt
```

## 5. Environment variables

Template utama ada di `.env.example`.

Untuk development Docker, service menggunakan `.env.example` secara default. Jika ingin override lokal:

```text
cp .env.example .env
```

Variable penting:

| Variable | Fungsi |
| --- | --- |
| `DJANGO_SETTINGS_MODULE` | Settings aktif, contoh `config.settings.dev` |
| `DJANGO_SECRET_KEY` | Secret Django/JWT, wajib diganti di staging/production |
| `DATABASE_URL` | Koneksi database |
| `CELERY_BROKER_URL` | Redis broker Celery |
| `USE_S3` | Aktifkan storage S3/MinIO |
| `MINIO_ENDPOINT` | Endpoint MinIO di Docker |
| `NEXT_PUBLIC_API_URL` | API URL untuk web |
| `EXPO_PUBLIC_API_URL` | API URL untuk mobile |
| `EMAIL_HOST` / `EMAIL_PORT` | SMTP development/production |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth |

Untuk Expo di physical device, jangan gunakan `localhost` jika backend berjalan di laptop. Gunakan IP LAN laptop:

```text
EXPO_PUBLIC_API_URL=http://192.168.1.10:8000
```

## 6. Menjalankan service dengan Docker

Start stack sesuai pilihan client:

```text
pnpm docker:dev
```

Start API/backend stack saja, cocok untuk mobile-only development:

```text
pnpm docker:dev:api
```

Start API/backend stack plus Next.js web service:

```text
pnpm docker:dev:web
```

Service yang tersedia:

| Service | URL |
| --- | --- |
| Web/PWA | `http://localhost:3000` jika profile `web` aktif |
| Backend API | `http://localhost:8000` |
| Swagger/OpenAPI docs | `http://localhost:8000/api/docs/` |
| OpenAPI schema | `http://localhost:8000/api/schema/` |
| Django admin | `http://localhost:8000/admin/` |
| Mailpit | `http://localhost:8025` |
| MinIO API | `http://localhost:9000` |
| MinIO Console | `http://localhost:9001` |
| PostgreSQL | `localhost:5432` |
| Redis | `localhost:6379` |

MinIO bucket dibuat otomatis oleh `minio-init` menggunakan `infra/scripts/minio-init/init.sh`. Service `web` memakai Docker Compose profile `web`, sehingga tidak ikut berjalan untuk setup mobile-only/API-only.

Stop stack:

```text
docker compose down
```

Stop dan hapus volume data lokal:

```text
docker compose down -v
```

## 7. Menjalankan web secara lokal

```text
pnpm dev:web
```

Validasi web:

```text
pnpm --filter @turbo-boilerplate/web lint
pnpm --filter @turbo-boilerplate/web test
pnpm --filter @turbo-boilerplate/web build
```

Route utama:

- `/`
- `/login`
- `/register`
- `/forgot-password`
- `/reset-password`
- `/dashboard`

## 8. Menjalankan mobile

Start Expo dev server:

```text
pnpm dev:mobile
```

Target khusus:

```text
pnpm dev:mobile:ios
pnpm dev:mobile:android
pnpm dev:mobile:web
```

Mobile screen awal ada di:

```text
apps/mobile/app/index.tsx
```

Mobile API client ada di:

```text
apps/mobile/shared/api/client.ts
apps/mobile/shared/api/token-storage.ts
apps/mobile/features/auth/services/auth.service.ts
```

Mobile sudah memiliki contoh login/register ke endpoint Django:

- `POST /api/auth/login/`
- `POST /api/auth/register/`
- `GET /api/auth/me/`
- `POST /api/auth/logout/`

## 9. Menjalankan backend lokal tanpa Docker

Gunakan SQLite dan local storage untuk check/test cepat:

```text
cd backend
DJANGO_READ_DOTENV=False DATABASE_URL=sqlite:///db.sqlite3 USE_S3=False python manage.py check
DJANGO_READ_DOTENV=False DATABASE_URL=sqlite:///db.sqlite3 USE_S3=False python manage.py migrate
DJANGO_READ_DOTENV=False DATABASE_URL=sqlite:///db.sqlite3 USE_S3=False python manage.py runserver
```

Buat superuser:

```text
DJANGO_READ_DOTENV=False DATABASE_URL=sqlite:///db.sqlite3 USE_S3=False python manage.py createsuperuser
```

Generate/check migrations:

```text
DJANGO_READ_DOTENV=False DATABASE_URL=sqlite:///db.sqlite3 USE_S3=False python manage.py makemigrations
DJANGO_READ_DOTENV=False DATABASE_URL=sqlite:///db.sqlite3 USE_S3=False python manage.py makemigrations --check --dry-run
```

## 10. Authentication flow

Backend auth endpoints:

| Method | Endpoint | Fungsi |
| --- | --- | --- |
| `POST` | `/api/auth/register/` | Register user dan return token |
| `POST` | `/api/auth/login/` | Login email/password |
| `POST` | `/api/auth/logout/` | Blacklist refresh token |
| `POST` | `/api/auth/refresh/` | Refresh access token |
| `POST` | `/api/auth/verify/` | Verify token |
| `GET` | `/api/auth/me/` | Current authenticated user |
| `POST` | `/api/auth/password/forgot/` | Kirim reset email |
| `POST` | `/api/auth/password/reset/` | Reset password |
| `POST` | `/api/auth/password/change/` | Change password authenticated user |
| `POST` | `/api/auth/social/google/` | Google token login |

Contoh register:

```text
curl -X POST http://localhost:8000/api/auth/register/ \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@example.com","password":"StrongPass123!","firstName":"Demo","lastName":"User"}'
```

Contoh login:

```text
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@example.com","password":"StrongPass123!"}'
```

Contoh current user:

```text
curl http://localhost:8000/api/auth/me/ \
  -H "Authorization: Bearer ACCESS_TOKEN"
```

## 11. Product API

Product endpoint berada di:

```text
/api/products/
```

Endpoint ini membutuhkan authentication JWT. Model product menggunakan:

- UUID primary key.
- Money field dari `django-money`.
- JSON metadata.
- History dari `django-simple-history`.
- Admin support djangoql/import-export/json widget.

## 12. Admin Django Unfold

Admin tersedia di:

```text
http://localhost:8000/admin/
```

Fitur admin yang sudah disiapkan:

- Custom Unfold `ModelAdmin`.
- Product admin dengan import/export, djangoql search, JSON widget, history, money.
- Celery beat admin re-register menggunakan Unfold.
- Constance config app.
- Guardian/object permission app.

Untuk login admin, buat superuser dari container atau lokal:

```text
docker compose exec backend python manage.py createsuperuser
```

## 13. Email development

Forgot password menggunakan Celery task dan SMTP. Di Docker development email masuk ke Mailpit:

```text
http://localhost:8025
```

Pastikan service berikut berjalan:

- `backend`
- `celery-worker`
- `redis`
- `mailpit`

## 14. Storage media dengan MinIO

Development Docker menggunakan S3-compatible storage via MinIO.

Default credential:

```text
MINIO_ROOT_USER=minioadmin
MINIO_ROOT_PASSWORD=minioadmin
MINIO_BUCKET=turbo-media
```

Console:

```text
http://localhost:9001
```

Bucket otomatis dibuat oleh service `minio-init`.

## 15. Testing dan validation

Full validation lokal:

```text
python -m compileall -q backend
cd backend
DJANGO_READ_DOTENV=False DATABASE_URL=sqlite:///db.sqlite3 USE_S3=False python manage.py check
DJANGO_READ_DOTENV=False DATABASE_URL=sqlite:///db.sqlite3 USE_S3=False python manage.py makemigrations --check --dry-run
DJANGO_READ_DOTENV=False DATABASE_URL=sqlite:///db.sqlite3 USE_S3=False python -m pytest
cd ..
docker compose config -q
pnpm --filter @turbo-boilerplate/web lint
pnpm --filter @turbo-boilerplate/web test
pnpm --filter @turbo-boilerplate/web build
```

Backend test:

```text
pnpm test:backend
```

Frontend test:

```text
pnpm --filter @turbo-boilerplate/web test
```

Docker backend test overlay:

```text
pnpm docker:test
```

## 16. CI/CD

GitHub Actions ada di:

```text
.github/workflows/ci.yml
```

CI menjalankan:

- Frontend install, lint, test, build.
- Backend dependency install, compile, Django check, migration dry-run, pytest.
- Docker Compose config validation.

## 17. Generate OpenAPI client

Schema endpoint:

```text
http://localhost:8000/api/schema/
```

Generate TypeScript schema untuk web:

```text
pnpm generate:api
```

Output default:

```text
apps/web/shared/api/schema.ts
```

## 18. Architecture rules

### Web

- `apps/web/app/` hanya routing dan composition.
- Business logic web ada di `apps/web/features/<feature>/`.
- Reusable web code ada di `apps/web/shared/`.
- Cross-feature import harus lewat public barrel `index.ts`.

### Mobile

- `apps/mobile/app/` hanya screen/routing Expo Router.
- Business logic mobile ada di `apps/mobile/features/<feature>/`.
- Reusable mobile code ada di `apps/mobile/shared/`.
- API contract harus mengikuti backend OpenAPI schema.

### Backend architecture

- Domain app ada di `backend/apps/<domain>/`.
- Settings environment ada di `backend/config/settings/`.
- Jangan letakkan business logic besar di `config/urls.py` atau route handler tipis.

## 19. Environment deployment notes

### Development

- Settings: `config.settings.dev`.
- Debug enabled.
- Mailpit SMTP.
- MinIO local.
- Docker Compose recommended.

### Testing

- Settings: `config.settings.testing`.
- SQLite in-memory/local.
- Fast password hasher.
- Celery eager.
- Locmem email backend.

### Staging

- Settings: `config.settings.staging`.
- Debug disabled.
- Real Postgres/Redis/storage/SMTP.
- Use staging domains in CORS/CSRF variables.

### Production

- Settings: `config.settings.production`.
- Debug disabled.
- Strong `DJANGO_SECRET_KEY`.
- HTTPS-only cookies recommended.
- Use managed Postgres/Redis/S3-compatible storage.
- Run Gunicorn backend target and Next.js production target.

## 20. Troubleshooting

### Web cannot reach backend

- Check `NEXT_PUBLIC_API_URL`.
- Check CORS variables: `CORS_ALLOWED_ORIGINS`, `CSRF_TRUSTED_ORIGINS`.
- Check backend is reachable at `http://localhost:8000/api/docs/`.

### Mobile cannot reach backend

- On physical device, `localhost` points to the device, not laptop.
- Set `EXPO_PUBLIC_API_URL` to laptop LAN IP.
- Ensure backend binds to `0.0.0.0:8000` in Docker/dev.

### MinIO bucket missing

Run:

```text
docker compose up minio minio-init
```

Then verify in console `http://localhost:9001`.

### Password reset email not visible

- Check `celery-worker` is running.
- Check `mailpit` at `http://localhost:8025`.
- Check Redis is healthy.

### Docker starts with stale data

Reset volumes:

```text
docker compose down -v
```

Then start again:

```text
pnpm docker:dev
```
