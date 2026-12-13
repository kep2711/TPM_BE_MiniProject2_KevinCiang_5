# TPM BE Mini Project 2 - Cafevin API

REST API dengan Express.js, MySQL, dan Prisma ORM.

## Instalasi
1. `npm install`
2. Salin `.env.example` menjadi `.env`, sesuaikan `DATABASE_URL`
3. Buat database `cafevin` di MySQL
4. `npx prisma migrate dev`
5. `npm run seed` 
6. `npm run dev` (http://localhost:3000)
7. Buka `Frontend/index.html` dengan Live Server

## Endpoint
| GET | /api/categories?withItems=true | Daftar kategori |
| GET, PUT, PATCH, DELETE | /api/categories/:id | Detail, ubah, hapus |
| POST | /api/categories | Tambah kategori |
| GET | /api/items?search=&categoryId=&page=&pageSize=&sortBy=&sortOrder= | Daftar item + kategori |
| GET, PUT, PATCH, DELETE | /api/items/:id | Detail, ubah, hapus |
| POST | /api/items | Tambah item |

Status: 200, 201, 204, 400, 404, 409, 500.

