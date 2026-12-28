# FlipPlay

FlipPlay adalah aplikasi demonstrasi hiburan digital yang menggabungkan anime, drama, manga, dan novel dalam satu frontend. Project ini mengintegrasikan frontend statis, REST API Laravel, autentikasi JWT, role-based access, MySQL, pencarian/filter, dan upload cover.

## Persiapan

- PHP 8.2 atau lebih baru
- Composer
- MySQL/MariaDB XAMPP
- Python 3 (untuk server frontend statis)

## Konfigurasi database

Buat database `flipplay` melalui phpMyAdmin atau terminal MySQL:

```sql
CREATE DATABASE flipplay CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Pastikan backend dapat terhubung ke MySQL melalui `backend/.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=flipplay
DB_USERNAME=root
DB_PASSWORD=
```

## Menjalankan backend

```powershell
cd backend
composer install
Copy-Item .env.example .env
php artisan key:generate
php artisan jwt:secret
php artisan config:clear
php artisan migrate:fresh --seed
php artisan storage:link
php artisan serve --host=127.0.0.1 --port=8000
```

Backend aktif di `http://127.0.0.1:8000`.

## Menjalankan frontend

Terminal baru:

```powershell
cd ..
python -m http.server 8080
```

Buka `http://127.0.0.1:8080`.

## Akun demo

| Role | Email | Password |
|---|---|---|
| User | `user@flipplay.local` | `password123` |
| Creator | `creator@flipplay.local` | `password123` |

## Fitur

- Landing page dan navigasi responsif.
- Light/dark theme.
- The Vibe Grid dengan pencarian judul, filter format/genre pada card, dan filter Aura.
- Sign-in berbasis JWT melalui backend.
- Akun dropdown untuk melihat identitas dan logout.
- Creator Studio yang hanya ditampilkan untuk role creator.
- Tambah media beserta genre, aura, deskripsi, dan cover.
- CRUD media melalui REST API dengan middleware autentikasi dan role.
- Penyimpanan data media dan user di MySQL.
- Upload cover melalui Laravel public storage.
- Pengujian endpoint melalui `FlipPlay.postman_collection.json`.

## Endpoint API

| Method | Endpoint | Autentikasi | Deskripsi |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Registrasi user |
| POST | `/api/auth/login` | Public | Login dan menerima JWT |
| GET | `/api/auth/me` | Bearer | Profil user aktif |
| POST | `/api/auth/logout` | Bearer | Logout |
| GET | `/api/media` | Public | Daftar media |
| GET | `/api/media/{id}` | Public | Detail media |
| POST | `/api/media` | Creator/Admin | Tambah media |
| POST/PATCH | `/api/media/{id}` | Creator/Admin | Ubah media |
| DELETE | `/api/media/{id}` | Creator/Admin | Hapus media |

API dapat diperiksa langsung di `http://127.0.0.1:8000/api/media`.

