
# LKP 4A - RESTful API dengan Express.js

## Deskripsi
Project ini merupakan praktikum pembuatan RESTful API sederhana menggunakan Node.js dan Express.js. API menyediakan fitur CRUD (Create, Read, Update, Delete) untuk mengelola data barang.

## Teknologi
- Node.js
- Express.js
- Nodemon
- Visual Studio Code

## Instalasi
1. Clone atau buka folder project.
2. Jalankan perintah:

npm install

## Menjalankan Server

npm run dev

Server berjalan pada:
http://localhost:3000

## Daftar Endpoint

| Method | Endpoint | Fungsi |
|--------|----------|--------|
| GET | /api/items | Menampilkan semua data |
| GET | /api/items/:id | Menampilkan data berdasarkan ID |
| POST | /api/items | Menambahkan data |
| PUT | /api/items/:id | Mengubah data |
| DELETE | /api/items/:id | Menghapus data |

## Pengujian
Pengujian dilakukan menggunakan REST Client melalui file request.http.

Pengujian meliputi:
1. GET semua data.
2. GET berdasarkan ID.
3. POST tambah data.
4. PUT ubah data.
5. DELETE data.
6. Pengujian Error 404.
7. Pengujian Error 400.

## Kesimpulan
Praktikum ini berhasil membangun RESTful API menggunakan Express.js dengan fitur CRUD, validasi input, serta penanganan HTTP status code.
