# FlipPlay Demo

## Deskripsi

FlipPlay adalah aplikasi demo streaming dan reading entertainment. Repository ini berisi frontend statis serta backend Laravel untuk data media, autentikasi JWT, role creator/user, dan upload cover.

## Menjalankan secara lokal

1. Start MySQL (currently tested with the active MySQL 8 server on port 3306).
2. Create database `flipplay`.
3. Backend:

```powershell
cd backend
copy .env.example .env
php artisan key:generate
php artisan jwt:secret
php artisan migrate:fresh --seed
php artisan storage:link
php artisan serve --host=127.0.0.1 --port=8000
```

4. Frontend:

```powershell
cd ..
python -m http.server 8080
```

Open `http://127.0.0.1:8080`.

## Fitur dan cara penggunaan

- **Discover/The Vibe Grid:** memuat media dari API dan dapat dicari serta difilter berdasarkan Aura.
- **Login:** gunakan akun user atau creator pada dialog sign-in.
- **Creator Studio:** hanya ditampilkan untuk role creator dan dapat membuat media beserta cover.
- **JWT:** token disimpan di localStorage frontend dan dikirim ke protected route melalui Bearer Token.
- **Database:** data media dan user tersimpan di MySQL.

## API yang tersedia

| Method | Endpoint | Auth/Role | Deskripsi |
|---|---|---|---|
| POST | /api/auth/register | Public | Registrasi user |
| POST | /api/auth/login | Public | Login dan menerima JWT |
| GET | /api/auth/me | Bearer | Profil user aktif |
| POST | /api/auth/logout | Bearer | Logout JWT |
| GET | /api/media | Public | Daftar media |
| GET | /api/media/{id} | Public | Detail media |
| POST | /api/media | Creator/Admin | Tambah media |
| POST/PATCH | /api/media/{id} | Creator/Admin | Ubah media |
| DELETE | /api/media/{id} | Creator/Admin | Hapus media |

Gunakan `FlipPlay.postman_collection.json` untuk pengujian endpoint.

## Kendala/yang belum selesai

- Development Challenge UAP belum dapat ditentukan karena paket soal individual tidak tersedia pada PDF/pesan yang diberikan.
- Koneksi MySQL XAMPP saat ini bermasalah pada tabel privilege; aplikasi lokal telah diverifikasi memakai MySQL Laragon aktif pada port 3306.
- Deployment Railway/Vercel belum dilakukan.
- Validasi browser dan Postman untuk seluruh endpoint perlu dijalankan pada sesi demonstrasi.
- Modul 3 PHP/OOP CLI tersedia di `module3-php-oop-demo.php`.
- Repository belum dipush/deployment belum dilakukan karena membutuhkan akun dan remote GitHub.

## Demo accounts

- User: `user@flipplay.local` / `password123`
- Creator: `creator@flipplay.local` / `password123`

