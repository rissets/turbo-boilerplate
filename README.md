# Turbo Boilerplate

Boilerplate full-stack berbasis **Turborepo** untuk membangun aplikasi modern dengan **Django REST API**, **Next.js/React web/PWA**, dan **Expo/React Native mobile**. Struktur ini disiapkan agar bisa dipakai untuk aplikasi **web**, **PWA**, **mobile iOS/Android**, dan client lain yang mengonsumsi API seperti desktop app.

Dokumentasi tambahan:

- Panduan penggunaan lengkap: [`docs/usage.md`](./docs/usage.md)
- Planning dan roadmap arsitektur: [`docs/turbo-boilerplate-planning.md`](./docs/turbo-boilerplate-planning.md)
- Aturan agent/coding: [`AGENTS.md`](./AGENTS.md) dan [`CLAUDE.md`](./CLAUDE.md)

## Daftar isi

1. [Fitur utama](#fitur-utama)
2. [Stack teknologi](#stack-teknologi)
3. [Struktur repository](#struktur-repository)
4. [Prasyarat](#prasyarat)
5. [Setup cepat](#setup-cepat)
6. [Memilih target aplikasi](#memilih-target-aplikasi)
7. [Konfigurasi environment](#konfigurasi-environment)
8. [Menjalankan dengan Docker](#menjalankan-dengan-docker)
9. [Menjalankan web](#menjalankan-web)
10. [Menjalankan mobile](#menjalankan-mobile)
11. [Menjalankan backend lokal](#menjalankan-backend-lokal)
12. [Fitur authentication](#fitur-authentication)
13. [Fitur backend dan admin](#fitur-backend-dan-admin)
14. [Storage, email, dan background task](#storage-email-dan-background-task)
15. [Testing dan validasi](#testing-dan-validasi)
16. [Generate OpenAPI client](#generate-openapi-client)
17. [Deployment environment](#deployment-environment)
18. [Aturan arsitektur](#aturan-arsitektur)
19. [Troubleshooting](#troubleshooting)

## Fitur utama

- Monorepo dengan Turborepo dan pnpm workspace.
- Dynamic app selection: bisa pilih **web-only**, **mobile-only**, atau **web + mobile**.
- Django REST API siap production-style dengan environment terpisah.
- Custom user model berbasis UUID dan email.
- Authentication lengkap: register, login, logout, refresh token, current user, forgot password, reset password, change password, dan placeholder Google/social login.
- Next.js App Router untuk web/PWA.
- Expo Router untuk mobile iOS/Android/mobile web.
- Docker Compose lengkap: PostgreSQL, Redis, MinIO, Mailpit, backend, Celery worker, Celery beat, dan optional web container.
- MinIO init otomatis untuk membuat bucket development.
- Django Unfold admin dengan integrasi django-celery-beat, djangoql, django-money, django-constance, django-json-widget, django-import-export, django-simple-history, dan django-guardian.
- drf-spectacular untuk OpenAPI schema dan Swagger UI.
- Testing scaffold untuk backend dan web.
- CI GitHub Actions yang adaptif terhadap client yang dipilih.

## Stack teknologi

### Backend

- Django 5.2
- Django REST Framework
- SimpleJWT + token blacklist
- drf-spectacular
- Django Unfold
- Celery + Redis
- PostgreSQL
- MinIO/S3-compatible media storage
- Whitenoise static files
- social-auth-app-django
- django-celery-beat
- django-constance
- django-money
- djangoql
- django-json-widget
- django-import-export
- django-simple-history
- django-guardian
- pytest + pytest-django

### Web/PWA

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS
- shadcn-style UI primitives
- Radix UI
- TanStack Query
- Axios
- React Hook Form
- Zod
- Sonner
- lucide-react
- next-themes
- Vitest + Testing Library

### Mobile

- Expo 56
- React Native 0.85
- Expo Router
- TypeScript
- AsyncStorage
- Axios
- iOS, Android, dan mobile web target

### Infrastructure

- Docker Compose
- PostgreSQL 17
- Redis 7
- MinIO + init script
- Mailpit
- Celery worker
- Celery beat
- Optional Nginx reverse proxy config

## Struktur repository

```text
apps/
  web/                         Next.js web/PWA client
    app/                       Next.js route layer
    features/                  Web feature modules
    shared/                    Web shared utilities/components
  mobile/                      Expo/React Native mobile client
    app/                       Expo Router screens
    features/                  Mobile feature modules
    shared/                    Mobile shared utilities
backend/
  apps/
    accounts/                  Custom user model dan auth API
    products/                  Sample product domain
    files/                     Media asset model
    audit/                     Audit event model
    notifications/             Async notification task scaffolding
    core/                      Health check dan admin/common callbacks
  config/                      Django settings, urls, celery, wsgi/asgi
infra/
  docker/                      Backend/frontend/nginx Docker config
  scripts/minio-init/          MinIO bucket bootstrap script
docs/                          Planning dan usage documentation
.github/workflows/ci.yml       CI validation
scripts/select-apps.mjs        Dynamic client selector
```

> Catatan: folder root `app/` lama sudah tidak dipakai. Web route berada di `apps/web/app/`, dan mobile screen berada di `apps/mobile/app/`.

## Prasyarat

- Node.js 22+
- pnpm 9+
- Python 3.12+ direkomendasikan
- Docker dan Docker Compose
- Untuk mobile native:
  - Xcode/iOS Simulator untuk iOS
  - Android Studio/Emulator untuk Android

Aktifkan Corepack jika pnpm belum tersedia:

```text
corepack enable
```

## Setup cepat

Clone repository, masuk ke folder project, lalu pilih client app yang ingin dipakai:

```text
pnpm setup:apps
pnpm install
```

Jalankan stack development:

```text
pnpm docker:dev
```

URL development utama:

| Service | URL |
| --- | --- |
| Web/PWA | `http://localhost:3000` jika web profile aktif |
| Backend API | `http://localhost:8000` |
| Swagger docs | `http://localhost:8000/api/docs/` |
| OpenAPI schema | `http://localhost:8000/api/schema/` |
| Django admin | `http://localhost:8000/admin/` |
| Mailpit | `http://localhost:8025` |
| MinIO console | `http://localhost:9001` |

## Memilih target aplikasi

Repository ini membawa template `apps/web` dan `apps/mobile` agar fleksibel. Saat memulai project baru, pilih salah satu target supaya folder dan script tidak mubazir.

### Opsi target

| Target | Hasil | Cocok untuk |
| --- | --- | --- |
| `web` | Menyimpan `apps/web`, menghapus `apps/mobile` | Web app, dashboard, SaaS, PWA |
| `mobile` | Menyimpan `apps/mobile`, menghapus `apps/web` | iOS/Android app dengan Django API |
| `both` | Menyimpan `apps/web` dan `apps/mobile` | Produk web + mobile dari API yang sama |

### Command setup

```text
pnpm setup:apps       # interaktif
pnpm setup:web        # web-only
pnpm setup:mobile     # mobile-only
pnpm setup:both       # web + mobile
```

Preview tanpa menghapus folder atau mengubah `package.json`:

```text
node scripts/select-apps.mjs web --dry-run
node scripts/select-apps.mjs mobile --dry-run
node scripts/select-apps.mjs both --dry-run
```

Setelah memilih target:

```text
pnpm install
```

Commit hasil perubahan:

```text
git add package.json pnpm-lock.yaml apps scripts docs README.md
git commit -m "chore: configure selected app target"
```

> Penting: `setup:web` dan `setup:mobile` menghapus folder app yang tidak dipakai. Gunakan `--dry-run` sebelum apply. Jika folder template sudah dihapus, selector akan menolak target yang membutuhkan folder tersebut.

## Konfigurasi environment

Template environment ada di `.env.example`. Untuk override lokal:

```text
cp .env.example .env
```

Variable penting:

| Variable | Fungsi |
| --- | --- |
| `DJANGO_SETTINGS_MODULE` | Settings Django aktif, contoh `config.settings.dev` |
| `DJANGO_SECRET_KEY` | Secret key Django/JWT, wajib diganti di staging/production |
| `DJANGO_ALLOWED_HOSTS` | Host yang diizinkan Django |
| `DATABASE_URL` | Koneksi PostgreSQL/SQLite |
| `REDIS_URL` | URL Redis |
| `CELERY_BROKER_URL` | Broker Celery |
| `CELERY_RESULT_BACKEND` | Backend result Celery |
| `USE_S3` | Aktif/nonaktif S3-compatible storage |
| `MINIO_ENDPOINT` | Endpoint MinIO development |
| `MINIO_BUCKET` | Bucket media |
| `AWS_ACCESS_KEY_ID` | Access key S3/MinIO |
| `AWS_SECRET_ACCESS_KEY` | Secret key S3/MinIO |
| `EMAIL_HOST` / `EMAIL_PORT` | SMTP server |
| `DEFAULT_FROM_EMAIL` | Sender default email |
| `NEXT_PUBLIC_API_URL` | URL API untuk web |
| `EXPO_PUBLIC_API_URL` | URL API untuk mobile |
| `CORS_ALLOWED_ORIGINS` | Origin frontend yang boleh akses API |
| `CSRF_TRUSTED_ORIGINS` | Origin trusted untuk CSRF |
| `GOOGLE_CLIENT_ID` | Client ID Google OAuth |
| `GOOGLE_CLIENT_SECRET` | Secret Google OAuth |

Untuk Expo di physical device, jangan gunakan `localhost` karena itu menunjuk ke device. Gunakan IP LAN laptop:

```text
EXPO_PUBLIC_API_URL=http://192.168.1.10:8000
```

## Menjalankan dengan Docker

### API/backend stack saja

Cocok untuk mobile-only development atau jika web dijalankan lokal tanpa container:

```text
pnpm docker:dev:api
```

### API + web container

```text
pnpm docker:dev:web
```

### Default sesuai target

```text
pnpm docker:dev
```

Pada target `web` atau `both`, script default menjalankan Docker Compose dengan profile `web`. Pada target `mobile`, default hanya menjalankan API/backend stack.

### Service Docker

| Service | Fungsi |
| --- | --- |
| `postgres` | Database utama |
| `redis` | Cache/message broker |
| `minio` | S3-compatible media storage |
| `minio-init` | Membuat bucket MinIO otomatis |
| `mailpit` | SMTP inbox development |
| `backend` | Django API |
| `celery-worker` | Background task worker |
| `celery-beat` | Periodic task scheduler |
| `web` | Next.js dev server, hanya profile `web` |

Stop stack:

```text
docker compose down
```

Reset volume data lokal:

```text
docker compose down -v
```

## Menjalankan web

Install dependencies:

```text
pnpm install
```

Run Next.js development server:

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

| Route | Fungsi |
| --- | --- |
| `/` | Landing/home |
| `/login` | Login |
| `/register` | Register |
| `/forgot-password` | Request reset password |
| `/reset-password` | Reset password |
| `/dashboard` | Authenticated dashboard |

Kode web mengikuti feature-based architecture:

```text
apps/web/app/          Route layer
apps/web/features/     Feature modules
apps/web/shared/       Shared UI, API, hooks, utilities
```

## Menjalankan mobile

Start Expo:

```text
pnpm dev:mobile
```

Target native/web:

```text
pnpm dev:mobile:ios
pnpm dev:mobile:android
pnpm dev:mobile:web
```

File penting:

```text
apps/mobile/app/_layout.tsx
apps/mobile/app/index.tsx
apps/mobile/shared/api/client.ts
apps/mobile/shared/api/token-storage.ts
apps/mobile/features/auth/services/auth.service.ts
```

Mobile menggunakan API Django yang sama dengan web. Pastikan `EXPO_PUBLIC_API_URL` mengarah ke backend yang dapat diakses emulator/device.

## Menjalankan backend lokal

Buat virtual environment dan install dependency:

```text
python -m venv .venv
source .venv/bin/activate
python -m pip install -r backend/requirements/dev.txt
```

Run backend cepat dengan SQLite dan local storage:

```text
cd backend
DJANGO_READ_DOTENV=False DATABASE_URL=sqlite:///db.sqlite3 USE_S3=False python manage.py migrate
DJANGO_READ_DOTENV=False DATABASE_URL=sqlite:///db.sqlite3 USE_S3=False python manage.py runserver
```

Django checks:

```text
DJANGO_READ_DOTENV=False DATABASE_URL=sqlite:///db.sqlite3 USE_S3=False python manage.py check
DJANGO_READ_DOTENV=False DATABASE_URL=sqlite:///db.sqlite3 USE_S3=False python manage.py makemigrations --check --dry-run
```

Buat superuser:

```text
DJANGO_READ_DOTENV=False DATABASE_URL=sqlite:///db.sqlite3 USE_S3=False python manage.py createsuperuser
```

Jika memakai Docker:

```text
docker compose exec backend python manage.py createsuperuser
```

## Fitur authentication

Backend auth tersedia di `/api/auth/`.

| Method | Endpoint | Fungsi |
| --- | --- | --- |
| `POST` | `/api/auth/register/` | Register user dan return token |
| `POST` | `/api/auth/login/` | Login email/password |
| `POST` | `/api/auth/logout/` | Logout dan blacklist refresh token |
| `POST` | `/api/auth/refresh/` | Refresh access token |
| `POST` | `/api/auth/verify/` | Verify token |
| `GET` | `/api/auth/me/` | Current user |
| `POST` | `/api/auth/password/forgot/` | Kirim email reset password |
| `POST` | `/api/auth/password/reset/` | Reset password |
| `POST` | `/api/auth/password/change/` | Change password user login |
| `POST` | `/api/auth/social/google/` | Google/social login placeholder |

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

Frontend web dan mobile sudah memiliki service/client untuk endpoint auth ini.

## Fitur backend dan admin

### Backend apps

| App | Fungsi |
| --- | --- |
| `accounts` | Custom user model, auth serializers/views, JWT flow |
| `products` | Sample domain untuk product API |
| `files` | Media asset model untuk file/media storage |
| `audit` | Audit event model |
| `notifications` | Background notification/email task scaffold |
| `core` | Health check dan callback umum |

### Product API

Endpoint sample:

```text
/api/products/
```

Product domain mencontohkan penggunaan:

- UUID primary key
- `django-money`
- JSON metadata
- `django-simple-history`
- import/export admin
- djangoql search
- JSON widget admin

### Django admin

Admin tersedia di:

```text
http://localhost:8000/admin/
```

Admin memakai Django Unfold dan sudah menyiapkan integrasi:

- Product admin modern
- django-celery-beat schedule admin
- django-constance configuration
- djangoql search
- django-import-export
- django-json-widget
- django-simple-history
- django-guardian/object permissions

## Storage, email, dan background task

### MinIO media storage

Development Docker memakai MinIO sebagai S3-compatible storage.

Default:

```text
MINIO_ROOT_USER=minioadmin
MINIO_ROOT_PASSWORD=minioadmin
MINIO_BUCKET=turbo-media
```

Console:

```text
http://localhost:9001
```

Bucket dibuat otomatis oleh service `minio-init`.

### Email development

Email development memakai Mailpit:

```text
http://localhost:8025
```

Forgot password akan mengirim email melalui Celery task. Pastikan service berikut berjalan:

- `redis`
- `backend`
- `celery-worker`
- `mailpit`

### Celery

- Worker: menjalankan background task.
- Beat: menjalankan periodic task dari django-celery-beat.
- Redis: broker message queue.

## Testing dan validasi

Validasi umum:

```text
pnpm lint
pnpm test
pnpm build
```

Backend test:

```text
pnpm test:backend
```

Web test:

```text
pnpm --filter @turbo-boilerplate/web test
```

Mobile lint:

```text
pnpm --filter @turbo-boilerplate/mobile lint
```

Docker config validation:

```text
docker compose config -q
docker compose --profile web config -q
```

Full quick validation yang umum dipakai:

```text
node --check scripts/select-apps.mjs
docker compose config -q
docker compose --profile web config -q
pnpm --filter @turbo-boilerplate/mobile lint
pnpm --filter @turbo-boilerplate/web lint
pnpm --filter @turbo-boilerplate/web test
```

## Generate OpenAPI client

Schema tersedia di:

```text
http://localhost:8000/api/schema/
```

Generate TypeScript schema/client untuk web:

```text
pnpm generate:api
```

Output:

```text
apps/web/shared/api/schema.ts
```

Jika target `mobile-only`, script `generate:api` tidak disertakan karena `apps/web` tidak ada. Mobile tetap bisa menggunakan API service manual atau ditambahkan generator sesuai kebutuhan.

## Deployment environment

Django settings dipisah per environment:

| Environment | Settings module | Catatan |
| --- | --- | --- |
| Development | `config.settings.dev` | Debug aktif, Mailpit, MinIO lokal |
| Testing | `config.settings.testing` | SQLite/local, Celery eager, fast password hasher |
| Staging | `config.settings.staging` | Debug off, gunakan service staging |
| Production | `config.settings.production` | Debug off, secret kuat, HTTPS, managed services |

Checklist production:

- Ganti `DJANGO_SECRET_KEY`.
- Set `DJANGO_ALLOWED_HOSTS`.
- Set `CORS_ALLOWED_ORIGINS` dan `CSRF_TRUSTED_ORIGINS`.
- Gunakan PostgreSQL managed atau database production.
- Gunakan Redis managed untuk Celery/cache.
- Gunakan S3-compatible storage production.
- Gunakan SMTP production.
- Pastikan HTTPS dan secure cookies.
- Jalankan migration sebelum deploy.
- Jalankan collectstatic untuk backend production jika diperlukan.
- Build web dengan Next.js production target.

## Aturan arsitektur

### Web

- `apps/web/app/` hanya routing dan composition.
- Business logic web ditempatkan di `apps/web/features/<feature>/`.
- Reusable web code ditempatkan di `apps/web/shared/`.
- Cross-feature import harus lewat public barrel `index.ts`.

### Mobile

- `apps/mobile/app/` hanya screen/routing Expo Router.
- Business logic mobile ditempatkan di `apps/mobile/features/<feature>/`.
- Reusable mobile utilities ditempatkan di `apps/mobile/shared/`.
- Mobile menggunakan API contract yang sama dengan backend.

### Backend

- Domain app berada di `backend/apps/<domain>/`.
- Settings environment berada di `backend/config/settings/`.
- URL routing utama berada di `backend/config/urls.py`.
- Business logic harus tetap testable dan tidak ditumpuk di route/config.

### Import dan lint

- Ikuti import order dari `eslint.config.mjs`.
- Hindari `any` kecuali benar-benar perlu.
- Gunakan `console.warn` atau `console.error`, hindari `console.log`.
- Jangan memakai array index sebagai React key.
- Jaga cognitive complexity tetap rendah.
- Gunakan public barrel untuk akses antar feature.

## Troubleshooting

### Web tidak bisa akses backend

- Cek `NEXT_PUBLIC_API_URL`.
- Cek backend hidup di `http://localhost:8000/api/docs/`.
- Cek `CORS_ALLOWED_ORIGINS` dan `CSRF_TRUSTED_ORIGINS`.

### Mobile tidak bisa akses backend

- Jangan gunakan `localhost` di physical device.
- Set `EXPO_PUBLIC_API_URL` ke IP LAN laptop.
- Pastikan backend bind ke `0.0.0.0:8000` jika lewat Docker.

### MinIO bucket belum ada

Jalankan:

```text
docker compose up minio minio-init
```

Lalu cek console:

```text
http://localhost:9001
```

### Email reset password tidak masuk

- Cek `celery-worker` berjalan.
- Cek `redis` healthy.
- Cek Mailpit di `http://localhost:8025`.

### Docker data stale atau migration bermasalah

Reset volume lokal:

```text
docker compose down -v
pnpm docker:dev
```

### Ingin mengubah target setelah folder dihapus

Gunakan Git untuk restore folder template yang terhapus, atau mulai dari fresh clone/template. Selector tidak akan membuat ulang folder yang sudah dihapus.
