# Planning Turbo Boilerplate Django + React/Next

Dokumen ini merangkum planning untuk mengubah scaffold frontend saat ini menjadi **turbo boilerplate full-stack** berbasis Django + React/Next.js yang siap untuk aplikasi web, PWA, mobile, dan desktop.

## 1. Tujuan

Boilerplate ini ditargetkan untuk menjadi fondasi aplikasi modern yang:

- API-first dan dapat dikonsumsi oleh web, mobile, desktop, dan PWA.
- Memiliki frontend feature-based architecture yang selaras dengan pola domain/app pada Django.
- Memiliki backend Django yang modular, aman, dan siap production.
- Memiliki admin panel modern menggunakan Django Unfold.
- Memiliki setup Docker Compose lengkap untuk development, testing, staging, dan production.
- Memiliki authentication lengkap: register, login, logout, refresh token, forgot password, reset password, change password, social login, dan SMTP email.
- Menggunakan PostgreSQL, Redis, MinIO, Celery, dan Celery Beat.

## 2. Kondisi repository saat ini

Repository saat ini sudah menjadi Turborepo full-stack dengan Django backend, Next.js web/PWA, dan Expo/React Native mobile.

### File penting

- `README.md` — ringkasan setup full-stack.
- `docs/usage.md` — dokumentasi penggunaan lengkap.
- `Feature-Base-Architecture.txt` — referensi struktur frontend feature-based.
- `eslint.config.mjs` — konfigurasi linting, import sorting, boundary rules, Tailwind rules, dan SonarJS.
- `AGENTS.md` dan `CLAUDE.md` — instruksi arsitektur untuk agent/coding assistant.
- `apps/web/app/` — folder Next.js App Router saat ini.
- `apps/mobile/app/` — folder Expo Router mobile saat ini.

### Catatan penting

- Root `package.json`, workspace pnpm, Turbo config, Next.js config, TypeScript config, Tailwind/PostCSS, backend requirements, dan Docker Compose sudah tersedia.
- Route dan feature auth web sudah diisi; mobile memiliki starter screen login/register.
- Root `app/` lama sudah dihapus. Struktur aktif adalah `apps/web`, `apps/mobile`, dan `backend`.
- Desktop belum diimplementasikan, tetapi dapat ditambahkan sebagai `apps/desktop` memakai API yang sama.

## 3. Target struktur monorepo

Rekomendasi struktur akhir:

```text
turbo-boilerplate/
  apps/
    web/                         # Next.js frontend/PWA
    mobile/                      # Expo/React Native mobile app
    desktop/                     # optional: Tauri/Electron pada fase berikutnya

  backend/
    config/
      settings/
        base.py
        dev.py
        staging.py
        production.py
        testing.py
      urls.py
      api.py
      celery.py
      asgi.py
      wsgi.py
    apps/
      accounts/
      core/
      audit/
      files/
      notifications/
    requirements/
      base.txt
      dev.txt
      production.txt
      testing.txt
    manage.py

  packages/
    api-client/                  # generated OpenAPI client dari drf-spectacular
    ui/                          # optional shared UI package
    config/                      # shared eslint/tsconfig/tailwind config

  infra/
    docker/
      backend/
      frontend/
      nginx/
    scripts/
      minio-init/
      postgres-init/

  docker-compose.yml
  docker-compose.dev.yml
  docker-compose.staging.yml
  docker-compose.prod.yml
  docker-compose.test.yml
  .env.example
  README.md
```

## 4. Frontend planning

### 4.1 Stack frontend

Core stack:

- React
- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Radix UI
- React Hook Form
- Zod
- TanStack Query
- Axios atau typed fetch wrapper
- Zustand untuk client state ringan
- OpenAPI generated client dari `drf-spectacular`
- PWA support via service worker/manifest

Recommended packages:

```text
@tanstack/react-query
axios
zod
react-hook-form
@hookform/resolvers
zustand
lucide-react
sonner
date-fns
next-themes
class-variance-authority
tailwind-merge
clsx
openapi-typescript
orval atau openapi-fetch
```

### 4.2 Frontend architecture

Frontend harus mengikuti feature-based architecture dan diselaraskan dengan pola Django apps/domain.

```text
apps/web/
  app/                           # routing layer only
    (auth)/
      login/page.tsx
      register/page.tsx
      forgot-password/page.tsx
      reset-password/page.tsx
    (dashboard)/
      dashboard/page.tsx
      profile/page.tsx
    layout.tsx
    page.tsx
    global.css

  features/
    auth/
      components/
        LoginForm.tsx
        RegisterForm.tsx
        ForgotPasswordForm.tsx
        ResetPasswordForm.tsx
        ChangePasswordForm.tsx
        SocialLoginButtons.tsx
      hooks/
        useLogin.ts
        useLogout.ts
        useCurrentUser.ts
      services/
        auth.service.ts
      schemas/
        auth.schema.ts
      types/
        auth.type.ts
      index.ts

    accounts/
      components/
      hooks/
      services/
      schemas/
      types/
      index.ts

    dashboard/
      components/
      hooks/
      services/
      index.ts

    files/
      components/
      hooks/
      services/
      types/
      index.ts

  shared/
    api/
      client.ts
      token-storage.ts
      interceptors.ts
    components/
      ui/                         # shadcn components
      layout/
      feedback/
    constants/
    hooks/
    lib/
      utils.ts
    providers/
      QueryProvider.tsx
      ThemeProvider.tsx
      AuthProvider.tsx
```

### 4.3 Frontend rules

- `app/**/page.tsx` hanya boleh compose komponen dari public API feature.
- Business logic berada di `features/<feature>`.
- Komponen reusable global berada di `shared/components`.
- API client global berada di `shared/api`.
- Cross-feature import harus lewat `features/<feature>/index.ts`.
- `shared` tidak boleh import dari `features` atau `app`.
- Gunakan generated API client agar kontrak frontend-backend type-safe.

### 4.4 PWA support

Frontend harus memiliki:

- `manifest.webmanifest`.
- Service worker.
- Offline fallback page.
- Icon set untuk installable app.
- Cache strategy untuk static assets.
- Optional push notification preparation.

## 5. Backend planning

### 5.1 Stack backend

Core backend:

- Django
- Django REST Framework
- drf-spectacular
- django-unfold
- django-simplejwt
- django-cors-headers
- django-filter
- django-environ
- whitenoise
- django-storages
- psycopg atau psycopg2
- celery
- django-celery-beat
- django-redis
- redis
- social-auth-app-django
- django-guardian
- django-simple-history
- django-import-export
- django-constance
- django-json-widget
- django-money
- djangoql

### 5.2 Struktur backend

```text
backend/
  config/
    settings/
      base.py
      dev.py
      staging.py
      production.py
      testing.py
    urls.py
    api.py
    celery.py
    asgi.py
    wsgi.py

  apps/
    core/
      models.py
      permissions.py
      pagination.py
      exceptions.py
      responses.py
      admin.py

    accounts/
      models.py
      managers.py
      serializers.py
      views.py
      urls.py
      admin.py
      services/
        email_service.py
        token_service.py
        social_auth_service.py
      tests/

    files/
      models.py
      storage.py
      serializers.py
      views.py
      admin.py

    audit/
      models.py
      admin.py

    notifications/
      tasks.py
      services.py
      admin.py
```

### 5.3 Django settings environment

Gunakan split settings:

- `base.py` — konfigurasi umum.
- `dev.py` — development lokal.
- `staging.py` — staging domain dan security mendekati production.
- `production.py` — production hardening.
- `testing.py` — test database, fast password hasher, Celery eager mode.

## 6. Authentication planning

### 6.1 Custom user model

Custom user model wajib dibuat sejak awal migrasi pertama.

Target model:

```text
accounts.CustomUser
```

Field minimal:

- `id`
- `email`
- `username` optional
- `first_name`
- `last_name`
- `is_active`
- `is_staff`
- `is_superuser`
- `date_joined`
- `last_login`

Rekomendasi:

- Login utama menggunakan email.
- `AUTH_USER_MODEL = "accounts.CustomUser"`.
- User manager custom untuk `create_user` dan `create_superuser`.

### 6.2 Auth endpoints

Target API endpoints:

```text
POST /api/auth/register/
POST /api/auth/login/
POST /api/auth/logout/
POST /api/auth/token/refresh/
GET  /api/auth/me/
PATCH /api/auth/me/
POST /api/auth/password/forgot/
POST /api/auth/password/reset/
POST /api/auth/password/change/
POST /api/auth/social/google/
GET  /api/auth/social/providers/
```

### 6.3 JWT

Gunakan `django-simplejwt` dengan:

- Access token short-lived.
- Refresh token longer-lived.
- Token rotation optional.
- Token blacklist enabled.
- Logout memasukkan refresh token ke blacklist.

### 6.4 Email SMTP

Environment variables:

```text
EMAIL_BACKEND=
EMAIL_HOST=
EMAIL_PORT=
EMAIL_HOST_USER=
EMAIL_HOST_PASSWORD=
EMAIL_USE_TLS=
DEFAULT_FROM_EMAIL=
```

Development menggunakan Mailpit/Mailhog dari Docker Compose.

### 6.5 Social login

Gunakan `social-auth-app-django` untuk:

- Google login sebagai provider awal.
- Struktur extensible untuk provider lain seperti GitHub, Facebook, Apple, dan lainnya.

Environment variables:

```text
SOCIAL_AUTH_GOOGLE_OAUTH2_KEY=
SOCIAL_AUTH_GOOGLE_OAUTH2_SECRET=
```

## 7. Django Unfold planning

### 7.1 App ordering

Unfold harus berada sebelum `django.contrib.admin`.

```python
INSTALLED_APPS = [
    "unfold",
    "unfold.contrib.filters",
    "unfold.contrib.forms",
    "unfold.contrib.inlines",
    "unfold.contrib.import_export",
    "unfold.contrib.guardian",
    "unfold.contrib.simple_history",
    "unfold.contrib.constance",

    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",

    "rest_framework",
    "drf_spectacular",
    "django_filters",
    "corsheaders",
    "rest_framework_simplejwt.token_blacklist",

    "guardian",
    "simple_history",
    "import_export",
    "constance",
    "constance.backends.database",
    "django_json_widget",
    "djangoql",
    "django_celery_beat",
]
```

### 7.2 Admin base class

Semua admin class harus memakai `unfold.admin.ModelAdmin`.

```python
from unfold.admin import ModelAdmin

class ExampleAdmin(ModelAdmin):
    pass
```

### 7.3 Integrasi Unfold

- `django-celery-beat`: unregister default admin, lalu register ulang dengan `ModelAdmin` dari Unfold.
- `django-simple-history`: admin inherit dari `SimpleHistoryAdmin` dan `ModelAdmin`.
- `django-guardian`: tambahkan `unfold.contrib.guardian` agar object permission button tampil.
- `django-import-export`: gunakan form dari `unfold.contrib.import_export.forms`.
- `django-constance`: gunakan `UNFOLD_CONSTANCE_ADDITIONAL_FIELDS`.
- `django-json-widget`: cukup install dan aktifkan app, Unfold akan styling otomatis.
- `django-money`: didukung otomatis oleh Unfold.
- `djangoql`: search UI akan distyling otomatis oleh Unfold.

### 7.4 Unfold configuration

Admin dapat dikustomisasi dengan `UNFOLD` settings:

```python
UNFOLD = {
    "SITE_TITLE": "Turbo Boilerplate Admin",
    "SITE_HEADER": "Turbo Boilerplate",
    "SITE_SUBHEADER": "Django + React Platform",
    "SITE_SYMBOL": "speed",
    "SHOW_HISTORY": True,
    "SHOW_VIEW_ON_SITE": True,
    "DASHBOARD_CALLBACK": "config.unfold.dashboard_callback",
    "ENVIRONMENT": "config.unfold.environment_callback",
    "SIDEBAR": {
        "show_search": True,
        "show_all_applications": True,
        "navigation": [],
    },
}
```

## 8. API planning

### 8.1 DRF config

```python
REST_FRAMEWORK = {
    "DEFAULT_SCHEMA_CLASS": "drf_spectacular.openapi.AutoSchema",
    "DEFAULT_AUTHENTICATION_CLASSES": [
        "rest_framework_simplejwt.authentication.JWTAuthentication",
    ],
    "DEFAULT_PERMISSION_CLASSES": [
        "rest_framework.permissions.IsAuthenticated",
    ],
    "DEFAULT_FILTER_BACKENDS": [
        "django_filters.rest_framework.DjangoFilterBackend",
        "rest_framework.filters.SearchFilter",
        "rest_framework.filters.OrderingFilter",
    ],
}
```

### 8.2 OpenAPI endpoints

```text
GET /api/schema/
GET /api/docs/
GET /api/redoc/
```

Frontend harus generate client dari schema ini agar contract type-safe.

## 9. Storage dan media

### 9.1 Development storage

Gunakan MinIO sebagai S3-compatible object storage.

Docker services:

```text
minio
minio-init
```

`minio-init` wajib:

- Menunggu MinIO ready.
- Membuat bucket media.
- Membuat bucket static optional.
- Mengatur policy sesuai kebutuhan development.

### 9.2 Django storage

Gunakan `django-storages` dengan konfigurasi S3-compatible:

```text
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_STORAGE_BUCKET_NAME=
AWS_S3_ENDPOINT_URL=
AWS_S3_REGION_NAME=
AWS_S3_ADDRESSING_STYLE=path
```

## 10. Database, cache, broker, worker

### 10.1 PostgreSQL

- Database utama.
- Healthcheck wajib.
- Separate database untuk testing.
- Init script optional.

### 10.2 Redis

Redis digunakan untuk:

- Celery broker.
- Celery result backend.
- Django cache.
- Optional rate limiting/session cache.

### 10.3 Celery

Services:

```text
backend
celery-worker
celery-beat
redis
postgres
```

Celery Beat memakai `django-celery-beat`, sehingga scheduled task dapat dikelola dari Django Unfold admin.

## 11. Docker Compose planning

### 11.1 Development services

```text
frontend
backend
postgres
redis
celery-worker
celery-beat
minio
minio-init
mailpit
```

### 11.2 Production services

```text
frontend
backend
postgres
redis
celery-worker
celery-beat
minio atau external S3
nginx
```

### 11.3 Healthcheck

Wajib untuk:

- `postgres`
- `redis`
- `minio`
- `backend`

### 11.4 Startup order

```text
postgres + redis + minio
  -> minio-init
  -> backend migrate/collectstatic
  -> celery-worker
  -> celery-beat
  -> frontend
```

## 12. Environment planning

### 12.1 Development

```text
DJANGO_ENV=dev
DEBUG=True
SECRET_KEY=dev-secret
DATABASE_URL=postgres://postgres:postgres@postgres:5432/turbo_dev
REDIS_URL=redis://redis:6379/0
CELERY_BROKER_URL=redis://redis:6379/1
CELERY_RESULT_BACKEND=redis://redis:6379/2
AWS_ACCESS_KEY_ID=minioadmin
AWS_SECRET_ACCESS_KEY=minioadmin
AWS_STORAGE_BUCKET_NAME=media
AWS_S3_ENDPOINT_URL=http://minio:9000
EMAIL_HOST=mailpit
EMAIL_PORT=1025
FRONTEND_URL=http://localhost:3000
CORS_ALLOWED_ORIGINS=http://localhost:3000
```

### 12.2 Staging

- `DEBUG=False`.
- Domain staging.
- Real SMTP atau SMTP sandbox.
- Secure cookies aktif.
- Separate database.
- Separate bucket.
- CORS hanya domain staging.

### 12.3 Production

- `DEBUG=False`.
- `SECRET_KEY` kuat dan tidak di-commit.
- HTTPS only.
- Secure cookies.
- Allowed hosts strict.
- External object storage recommended.
- Real SMTP provider.
- Logging dan monitoring aktif.

### 12.4 Testing

- Separate test database.
- Fast password hasher.
- In-memory email backend.
- Celery eager mode.
- Storage dapat memakai local temporary storage atau MinIO test bucket.

## 13. Security checklist

- Custom user model sejak awal.
- JWT rotation dan blacklist.
- CORS strict per environment.
- CSRF configured untuk admin/session pages.
- Secure cookies di staging/production.
- Password reset token expiry.
- Rate limiting untuk auth endpoints.
- Social auth domain/provider validation.
- Object-level permission via Guardian.
- Audit trail via Simple History.
- Admin hanya untuk staff/superuser.
- `.env` tidak di-commit.

## 14. Testing plan

### 14.1 Backend testing

Recommended tools:

- `pytest`
- `pytest-django`
- `factory-boy`
- `faker`
- DRF `APIClient`

Test target:

```text
accounts/
  test_register.py
  test_login.py
  test_logout.py
  test_password_reset.py
  test_change_password.py
  test_social_login.py
  test_permissions.py

core/
  test_health.py
  test_settings.py

files/
  test_upload.py
  test_storage.py
```

### 14.2 Frontend testing

Recommended tools:

- Vitest
- React Testing Library
- Playwright
- MSW

Test target:

```text
features/auth/
  LoginForm.test.tsx
  RegisterForm.test.tsx
  ForgotPasswordForm.test.tsx
  ResetPasswordForm.test.tsx

e2e/
  auth.spec.ts
  pwa.spec.ts
```

## 15. Multi-platform capability

### 15.1 Web

Next.js menjadi primary web app.

### 15.2 PWA

PWA memakai web app yang sama dengan manifest, service worker, dan offline strategy.

### 15.3 Mobile

`apps/mobile` sudah tersedia dengan Expo/React Native. Mobile menggunakan API Django yang sama melalui `EXPO_PUBLIC_API_URL` dan memiliki starter auth service untuk login/register/me/logout.

### 15.4 Desktop

Fase berikutnya dapat menambahkan `apps/desktop` dengan Tauri atau Electron. Desktop app menggunakan API yang sama dan secure token storage.

## 16. Implementation phases

### Phase 1 — Monorepo foundation

- Pindahkan scaffold frontend ke `apps/web`.
- Tambahkan `pnpm-workspace.yaml`.
- Tambahkan root `package.json`.
- Tambahkan Next.js config, TypeScript config, Tailwind config.
- Tambahkan shadcn/ui setup.
- Perbaiki ESLint boundary path.

### Phase 2 — Backend foundation

- Scaffold Django project di `backend`.
- Tambahkan split settings.
- Tambahkan requirements per environment.
- Tambahkan Postgres, Redis, MinIO, Mailpit di Docker Compose.
- Tambahkan healthcheck.

### Phase 3 — Accounts and authentication

- Buat custom user model.
- Buat JWT login/register/logout/refresh.
- Buat current user endpoint.
- Buat forgot/reset/change password.
- Buat SMTP email template.
- Tambahkan Google social login.

### Phase 4 — Admin and integrations

- Install dan configure Django Unfold.
- Buat custom admin dashboard/sidebar.
- Integrasikan Celery Beat, Simple History, Guardian, Import Export, Constance, JSON Widget, django-money, dan djangoql.

### Phase 5 — Frontend auth

- Buat auth forms dengan shadcn/ui.
- Buat auth service dan hooks.
- Buat API client dengan token handling.
- Buat route protection.
- Buat dashboard shell.

### Phase 6 — OpenAPI contract

- Expose schema via `drf-spectacular`.
- Generate frontend API client.
- Pastikan service layer per feature memakai generated client.

### Phase 7 — PWA and production readiness

- Tambahkan manifest dan service worker.
- Tambahkan Docker production build.
- Tambahkan Nginx reverse proxy.
- Tambahkan static/media production strategy.
- Tambahkan logging.

### Phase 8 — Testing and CI

- Tambahkan backend tests.
- Tambahkan frontend unit dan e2e tests.
- Tambahkan Docker Compose testing profile.
- Tambahkan CI workflow.

### Phase 9 — Mobile foundation

- Tambahkan `apps/mobile` dengan Expo Router.
- Tambahkan mobile API client dan AsyncStorage token storage.
- Tambahkan starter screen login/register.
- Tambahkan root scripts `dev:mobile`, `dev:mobile:ios`, `dev:mobile:android`, dan `dev:mobile:web`.

## 17. Urutan implementasi yang direkomendasikan

1. Scaffold monorepo layout.
2. Jadikan `apps/web` runnable.
3. Scaffold Django backend dengan split settings.
4. Tambahkan Docker Compose development stack.
5. Tambahkan custom user model.
6. Tambahkan JWT auth endpoints.
7. Tambahkan SMTP password reset.
8. Tambahkan Django Unfold admin.
9. Tambahkan MinIO media storage dan init script.
10. Tambahkan frontend auth UI dengan shadcn/ui.
11. Tambahkan OpenAPI client generation.
12. Tambahkan staging/production compose files.
13. Tambahkan testing dan CI.

## 18. Risiko dan keputusan yang perlu dikunci

### 18.1 Lokasi frontend

Keputusan: gunakan `apps/web` agar monorepo scalable. Root `app/` lama sudah dihapus.

### 18.2 Social auth strategy

Pilihan:

- `social-auth-app-django` untuk backend-controlled social login.
- `django-allauth` jika ingin ekosistem auth yang lebih lengkap.

Rekomendasi awal: `social-auth-app-django` karena sesuai requirement.

### 18.3 Storage production

Pilihan:

- MinIO self-hosted.
- External S3-compatible storage.

Rekomendasi: dev memakai MinIO, production bisa pakai MinIO atau external S3 sesuai deployment.

### 18.4 Desktop/mobile implementation

Boilerplate perlu API-ready dulu. Implementasi mobile/desktop dapat dibuat pada fase berikutnya tanpa mengubah backend contract.

## 19. Definition of done

Boilerplate dianggap selesai jika:

- Frontend Next.js runnable.
- Backend Django runnable.
- Docker Compose dev dapat menjalankan frontend, backend, postgres, redis, minio, minio-init, mailpit, celery-worker, dan celery-beat.
- Auth register/login/logout/refresh/forgot/reset/change password berjalan.
- Social login Google tersedia.
- SMTP email terkirim ke Mailpit di dev.
- Django Unfold admin aktif dan semua integrasi utama tersedia.
- OpenAPI schema tersedia dan frontend memakai generated client.
- Environment dev/staging/production/testing terdokumentasi.
- PWA basic setup tersedia.
- Test backend dan frontend dasar tersedia.

## 20. Detail scaffold files yang perlu dibuat

Bagian ini adalah checklist teknis file/folder yang perlu dibuat saat mulai implementasi.

### 20.1 Root monorepo

```text
package.json
pnpm-workspace.yaml
turbo.json
.gitignore
.dockerignore
.env.example
docker-compose.yml
docker-compose.dev.yml
docker-compose.test.yml
docker-compose.staging.yml
docker-compose.prod.yml
README.md
docs/turbo-boilerplate-planning.md
```

Root `package.json` disarankan berisi script orkestrasi:

```text
dev                  # menjalankan frontend + backend stack dev
dev:web              # menjalankan Next.js saja
dev:backend          # menjalankan Django development server saja
docker:dev           # docker compose dev up
docker:test          # docker compose test up/run
lint                 # lint semua workspace
test                 # test semua workspace
format               # format semua workspace
generate:api         # generate frontend API client dari OpenAPI schema
```

### 20.2 Frontend files

```text
apps/web/package.json
apps/web/next.config.ts
apps/web/tsconfig.json
apps/web/postcss.config.mjs
apps/web/tailwind.config.ts
apps/web/components.json
apps/web/app/layout.tsx
apps/web/app/page.tsx
apps/web/app/global.css
apps/web/app/manifest.ts
apps/web/app/(auth)/login/page.tsx
apps/web/app/(auth)/register/page.tsx
apps/web/app/(auth)/forgot-password/page.tsx
apps/web/app/(auth)/reset-password/page.tsx
apps/web/app/(dashboard)/dashboard/page.tsx
apps/web/features/auth/index.ts
apps/web/shared/api/client.ts
apps/web/shared/api/token-storage.ts
apps/web/shared/providers/AppProvider.tsx
```

### 20.3 Backend files

```text
backend/manage.py
backend/pyproject.toml
backend/requirements/base.txt
backend/requirements/dev.txt
backend/requirements/production.txt
backend/requirements/testing.txt
backend/config/settings/base.py
backend/config/settings/dev.py
backend/config/settings/staging.py
backend/config/settings/production.py
backend/config/settings/testing.py
backend/config/urls.py
backend/config/api.py
backend/config/celery.py
backend/config/unfold.py
backend/apps/accounts/models.py
backend/apps/accounts/managers.py
backend/apps/accounts/serializers.py
backend/apps/accounts/views.py
backend/apps/accounts/urls.py
backend/apps/accounts/admin.py
backend/apps/accounts/services/email_service.py
backend/apps/accounts/services/token_service.py
backend/apps/accounts/services/social_auth_service.py
```

### 20.4 Infrastructure files

```text
infra/docker/backend/Dockerfile
infra/docker/backend/entrypoint.sh
infra/docker/frontend/Dockerfile
infra/docker/nginx/nginx.conf
infra/scripts/minio-init/create-buckets.sh
infra/scripts/postgres-init/README.md
```

## 21. Backend dependency plan

### 21.1 `requirements/base.txt`

```text
Django
djangorestframework
drf-spectacular
django-filter
django-cors-headers
django-environ
django-unfold
djangorestframework-simplejwt
psycopg[binary]
whitenoise
django-storages[s3]
celery
redis
django-redis
django-celery-beat
social-auth-app-django
django-guardian
django-simple-history
django-import-export
django-constance[database]
django-json-widget
django-money
djangoql
Pillow
gunicorn
```

### 21.2 Environment-specific requirements

```text
requirements/dev.txt:
  -r base.txt
  django-debug-toolbar
  ipython
  pytest
  pytest-django
  factory-boy
  faker
  coverage
  ruff

requirements/production.txt:
  -r base.txt
  sentry-sdk

requirements/testing.txt:
  -r dev.txt
```

## 22. Frontend dependency plan

### 22.1 Runtime dependencies

```text
next
react
react-dom
@tanstack/react-query
axios
zod
react-hook-form
@hookform/resolvers
zustand
lucide-react
sonner
date-fns
next-themes
class-variance-authority
clsx
tailwind-merge
@radix-ui/react-slot
@radix-ui/react-dialog
@radix-ui/react-dropdown-menu
@radix-ui/react-label
@radix-ui/react-toast
```

### 22.2 Development dependencies

```text
typescript
tailwindcss
postcss
autoprefixer
eslint
eslint-config-next
eslint-plugin-boundaries
eslint-plugin-simple-import-sort
eslint-plugin-unused-imports
eslint-plugin-tailwindcss
eslint-plugin-sonarjs
prettier
vitest
@testing-library/react
@testing-library/jest-dom
@testing-library/user-event
playwright
msw
openapi-typescript
orval
```

## 23. Detailed auth flow

### 23.1 Register

1. User submit `email`, `password`, `first_name`, dan `last_name`.
2. Backend validasi email unik dan password policy.
3. Backend membuat user inactive atau active tergantung strategi verifikasi email.
4. Backend mengirim email verification jika fitur verifikasi email diaktifkan.
5. Frontend redirect ke dashboard atau halaman check email.

### 23.2 Login

1. User submit email dan password.
2. Backend mengembalikan access token, refresh token, dan user profile.
3. Frontend menyimpan token sesuai strategi yang dipilih.
4. Frontend fetch `/api/auth/me/` untuk sinkronisasi user state.

### 23.3 Logout

1. Frontend mengirim refresh token ke `/api/auth/logout/`.
2. Backend blacklist refresh token.
3. Frontend menghapus token lokal.
4. Frontend redirect ke login.

### 23.4 Forgot dan reset password

1. User submit email ke endpoint forgot password.
2. Backend membuat token reset password.
3. Backend mengirim reset link ke email user.
4. Frontend submit `uid`, `token`, dan password baru.
5. Backend validasi token, update password, lalu invalidasi token.

### 23.5 Change password

1. User authenticated submit old password dan new password.
2. Backend validasi old password.
3. Backend update password.
4. Optional: blacklist semua refresh token lama.

### 23.6 Social login Google

1. Frontend mendapatkan Google OAuth credential/token.
2. Frontend submit token ke `/api/auth/social/google/`.
3. Backend validasi token ke Google/provider.
4. Backend membuat atau menghubungkan user.
5. Backend mengembalikan JWT pair dan user profile.

## 24. Token storage decision

Ada dua opsi utama untuk frontend token handling.

### 24.1 Access token memory, refresh token HttpOnly cookie

Kelebihan:

- Lebih aman terhadap XSS.
- Refresh token tidak mudah diakses JavaScript.

Kekurangan:

- Butuh CSRF/cookie configuration lebih hati-hati.
- Lebih kompleks untuk mobile/desktop.

### 24.2 Bearer token dengan storage adapter

Kelebihan:

- Lebih sederhana untuk API-first lintas web/mobile/desktop.
- Mudah dipakai oleh Expo, Tauri, atau Electron.

Kekurangan:

- Lebih sensitif terhadap XSS pada web.

Rekomendasi awal: gunakan **Authorization Bearer token** dengan storage adapter per platform. Untuk production web yang mengutamakan keamanan browser, tambahkan mode HttpOnly cookie sebagai opsi.

## 25. API contract detail

Semua response API sebaiknya konsisten.

### 25.1 Success response

```json
{
  "data": {},
  "message": "Success"
}
```

### 25.2 List response

```json
{
  "count": 100,
  "next": "http://localhost:8000/api/items/?page=2",
  "previous": null,
  "results": []
}
```

### 25.3 Error response

```json
{
  "type": "validation_error",
  "message": "Invalid input",
  "errors": {
    "email": ["This field is required."]
  }
}
```

## 26. Docker Compose blueprint

### 26.1 Development services

```text
postgres:
  image: postgres:16
  healthcheck: pg_isready

redis:
  image: redis:7-alpine
  healthcheck: redis-cli ping

minio:
  image: minio/minio
  command: server /data --console-address :9001

minio-init:
  image: minio/mc
  command: create media/static buckets

mailpit:
  image: axllent/mailpit

backend:
  build: infra/docker/backend
  command: python manage.py runserver 0.0.0.0:8000

celery-worker:
  build: infra/docker/backend
  command: celery -A config worker -l info

celery-beat:
  build: infra/docker/backend
  command: celery -A config beat -l info --scheduler django_celery_beat.schedulers:DatabaseScheduler

frontend:
  build: infra/docker/frontend
  command: pnpm dev
```

### 26.2 MinIO init behavior

`infra/scripts/minio-init/create-buckets.sh` harus idempotent dan melakukan:

1. Configure alias ke MinIO.
2. Buat bucket media jika belum ada.
3. Buat bucket static jika belum ada.
4. Set anonymous read policy untuk dev bila diperlukan.
5. Exit 0 jika bucket sudah ada.

## 27. Backend settings blueprint

### 27.1 `base.py`

Berisi `INSTALLED_APPS`, `MIDDLEWARE`, `AUTH_USER_MODEL`, DRF config, SimpleJWT config, Spectacular config, Celery config, Storage config, dan Unfold config.

### 27.2 `dev.py`

Berisi `DEBUG=True`, debug toolbar optional, email ke Mailpit, dan MinIO endpoint internal Docker.

### 27.3 `staging.py`

Berisi `DEBUG=False`, domain staging, secure cookie aktif, CORS strict, dan SMTP staging.

### 27.4 `production.py`

Berisi `DEBUG=False`, HTTPS settings, security headers, strict allowed hosts, logging/Sentry optional, dan external S3 atau MinIO production.

### 27.5 `testing.py`

Berisi fast password hasher, Celery eager, in-memory email backend, simplified cache, dan test database.

## 28. Frontend implementation blueprint

### 28.1 Shared API client

`shared/api/client.ts` harus menyediakan base URL dari `NEXT_PUBLIC_API_URL`, Authorization header, refresh token handling, dan error normalization.

### 28.2 Auth provider

`shared/providers/AuthProvider.tsx` bertanggung jawab untuk current user, `login`, `logout`, `refresh`, `refetchUser`, dan status `authenticated`, `unauthenticated`, `loading`.

### 28.3 Route protection

Protected route dapat dilakukan dengan middleware Next.js untuk redirect awal, client guard untuk validasi user state, dan backend sebagai sumber otorisasi utama.

### 28.4 Feature auth components

Komponen awal:

```text
LoginForm
RegisterForm
ForgotPasswordForm
ResetPasswordForm
ChangePasswordForm
SocialLoginButtons
```

Masing-masing memakai React Hook Form, Zod schema, shadcn/ui form components, TanStack Query mutation, dan toast feedback via `sonner`.

## 29. CI/CD planning

### 29.1 CI jobs

```text
lint-frontend
test-frontend
lint-backend
test-backend
build-frontend
build-backend-image
compose-smoke-test
```

### 29.2 Deployment jobs

Staging flow:

1. Trigger dari branch `develop` atau tag staging.
2. Build image.
3. Push image ke registry.
4. Deploy ke environment staging.
5. Run migration.

Production flow:

1. Trigger dari release tag.
2. Build immutable image.
3. Backup database sebelum migration.
4. Run migration.
5. Deploy rolling/blue-green jika platform mendukung.

## 30. Observability planning

Minimum observability:

- Structured logging Django.
- Request ID middleware.
- Health endpoint `/api/health/`.
- Readiness endpoint `/api/ready/`.
- Celery worker health visibility.
- Optional Sentry untuk backend dan frontend.

## 31. Data model awal

### 31.1 `accounts.CustomUser`

```text
id
email
username
first_name
last_name
is_active
is_staff
is_superuser
date_joined
last_login
```

### 31.2 `accounts.UserProfile`

```text
user
avatar
phone_number
timezone
locale
metadata JSONField
created_at
updated_at
```

### 31.3 `files.StoredFile`

```text
owner
file
bucket
key
original_name
content_type
size
checksum
visibility
created_at
updated_at
```

### 31.4 `audit.AuditEvent`

```text
actor
action
target_type
target_id
ip_address
user_agent
metadata JSONField
created_at
```

## 32. Command reference target

Setelah implementasi, command yang diharapkan tersedia:

```text
pnpm install
pnpm dev
pnpm dev:web
pnpm docker:dev
pnpm lint
pnpm test
pnpm generate:api

docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build
docker compose -f docker-compose.yml -f docker-compose.test.yml run --rm backend pytest

cd backend && python manage.py migrate
cd backend && python manage.py createsuperuser
cd backend && python manage.py spectacular --file schema.yml
```

## 33. Next action plan

Urutan kerja berikutnya jika dokumentasi ini akan langsung diimplementasikan:

1. Refactor repo menjadi monorepo `apps/web` dan `backend`.
2. Tambahkan root workspace files: `package.json`, `pnpm-workspace.yaml`, `turbo.json`.
3. Scaffold Next.js runtime config untuk frontend yang sudah ada.
4. Scaffold Django backend dan custom user model.
5. Tambahkan Docker Compose base + dev services.
6. Tambahkan MinIO init script.
7. Tambahkan auth API backend.
8. Tambahkan frontend auth forms.
9. Tambahkan Unfold admin integrations.
10. Tambahkan OpenAPI generation.
