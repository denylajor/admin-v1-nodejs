# admin-v1-nodejs

Backend REST API template berbasis **Node.js (ES Modules)**, **Express 5**, dan **MySQL (`mysql2/promise`)** dengan arsitektur berlapis (**Routes → Middleware → Controller → Service → Model → Helper**). Dokumen ini menjelaskan alur kerja template secara lengkap serta panduan langkah demi langkah agar seluruh developer menggunakan pola dan standar yang seragam saat menambah modul atau fitur baru.

---

## Daftar Isi

1. [Tech Stack](#tech-stack)
2. [Struktur Direktori](#struktur-direktori)
3. [Alur Kerja Aplikasi (Request Lifecycle)](#alur-kerja-aplikasi-request-lifecycle)
4. [Penjelasan Tiap Layer & Helper](#penjelasan-tiap-layer--helper)
5. [Setup & Menjalankan Project](#setup--menjalankan-project)
6. [SOP Pembuatan Modul Baru (Standar Seragam Developer)](#sop-pembuatan-modul-baru-standar-seragam-developer)
7. [Standar Format Response & Error Handling](#standar-format-response--error-handling)
8. [Daftar Endpoint API](#daftar-endpoint-api)
9. [Checklist Developer](#checklist-developer)

---

## Tech Stack

- **Runtime**: Node.js (v22+ / `node:22-alpine` pada `Dockerfile`)
- **Module System**: ES Modules (`"type": "module"` di `package.json`)
- **Framework**: Express v5 (`express`)
- **Database**: MySQL (`mysql2/promise` connection pool)
- **Migrasi Database**: Sequelize & Sequelize CLI (`sequelize`, `sequelize-cli`)
- **Autentikasi**: JSON Web Token (`jsonwebtoken`) & `bcrypt` (`SALT_ROUNDS = 10`)
- **Validasi Request**: Zod (`zod`)
- **Dev Tools**: `nodemon`, `dotenv`, `cors`
- **API Collection**: Postman (`collection/api-admin-v1.postman_collection.json`)

---

## Struktur Direktori

```text
admin-v1-nodejs/
├── collection/
│   └── api-admin-v1.postman_collection.json   # Koleksi Postman untuk testing API
├── config/
│   └── config.json                            # Konfigurasi koneksi Sequelize CLI
├── database/
│   ├── admin-v1-2026-12-17.sql                # Dump SQL lengkap (tabel, data awal, & views)
│   └── admin-v1_backup.sql
├── migrations/                                # File migrasi tabel via sequelize-cli
├── models/
│   └── index.js                               # Entry Sequelize (jika menggunakan ORM/CLI)
├── src/
│   ├── app.js                                 # Inisialisasi Express, CORS, JSON parser, & mount routes
│   ├── server.js                              # Entry point: cek koneksi DB & start HTTP server
│   ├── config/
│   │   ├── database.js                        # MySQL connection pool & connectDatabase()
│   │   ├── env.js                             # Pemetaan environment variables (.env)
│   │   └── jwt.js                             # generateToken() & verifyToken()
│   ├── controllers/                           # Layer penerima HTTP request & pengirim response
│   │   └── <NamaModul>/<NamaModul>Controller.js
│   ├── helper/                                # Query builder helper berbasis mysql2/promise
│   │   ├── countRecord.js
│   │   ├── deleteRecord.js
│   │   ├── fetchRecords.js
│   │   ├── fetchRow.js
│   │   ├── insertBatch.js
│   │   ├── insertRecord.js
│   │   ├── queryRunner.js
│   │   └── updateRecord.js
│   ├── middlewares/
│   │   ├── AuthMiddleware.js                  # Verifikasi JWT Bearer Token
│   │   └── ValidateMiddleware.js              # Validasi req.body menggunakan Zod schema
│   ├── models/                                # Layer akses database (helper / raw SQL / transaction)
│   │   └── <NamaModul>/<NamaModul>Model.js
│   ├── routes/                                # Definisi endpoint & pemasangan middleware
│   │   └── <NamaModul>/<NamaModul>Routes.js
│   ├── services/                              # Layer logika bisnis
│   │   └── <NamaModul>/<NamaModul>Service.js
│   ├── utils/
│   │   └── JwtHelper.js
│   └── validations/                           # Skema validasi Zod per modul
│       └── <NamaModul>/<NamaModul>Validation.js
├── .env                                       # Konfigurasi environment lokal
├── Dockerfile                                 # Container setup (Node 22 Alpine, port 3000)
└── package.json
```

---

## Alur Kerja Aplikasi (Request Lifecycle)

### 1. Startup Server
1. `src/server.js` memuat variabel environment via `dotenv.config()`.
2. Memanggil `connectDatabase()` dari `src/config/database.js` untuk memastikan pool koneksi MySQL aktif (`pool.getConnection()`). Jika gagal, proses berhenti (`process.exit(1)`).
3. Menjalankan `app.listen(PORT)` menggunakan instance Express dari `src/app.js`.

### 2. Alur Eksekusi HTTP Request
```text
Client Request
   │
   ▼
src/app.js (CORS + express.json() + Prefix Route /api/<Modul>)
   │
   ▼
src/routes/<Modul>/<Modul>Routes.js
   ├─► AuthMiddleware (opsional/wajib untuk route terproteksi: cek Bearer JWT)
   ├─► validate(schema) (opsional: validasi req.body dengan Zod)
   │
   ▼
src/controllers/<Modul>/<Modul>Controller.js
   │  (Ambil req.params / req.body / req.user, panggil Service, format JSON response)
   ▼
src/services/<Modul>/<Modul>Service.js
   │  (Logika bisnis: hash password, generate JWT, orchestrate query, dll.)
   ▼
src/models/<Modul>/<Modul>Model.js
   │  (Eksekusi query via src/helper/*, db.query(), atau transaction pool)
   ▼
MySQL Database (Tabel untuk Write, MySQL Views `v_*` untuk Read)
```

---

## Penjelasan Tiap Layer & Helper

### 1. Config (`src/config/`)
- **`env.js`**: Membaca `.env` dan mengekspor objek terstruktur (`app`, `database`, `jwt`).
- **`database.js`**: Membuat `mysql.createPool(...)` (`connectionLimit: 10`). Mengekspor `pool` (sebagai `default`) dan `connectDatabase()`.
- **`jwt.js`**:
  - `generateToken(user)`: Membuat JWT dengan payload `{ id, username, role, divisi, bagian }`, secret `env.jwt.secret`, dan durasi `env.jwt.expiresIn` (default `"1h"`).
  - `verifyToken(token)`: Memverifikasi token JWT.

### 2. Middleware (`src/middlewares/`)
- **`AuthMiddleware.js`**:
  - Mengambil header `Authorization: Bearer <token>`.
  - Jika tidak ada header → `401` (`"UnAuthorized User"`).
  - Memverifikasi token dengan `jwt.verify(token, env.jwt.secret)`.
  - Menyimpan payload hasil decode ke `req.user` lalu memanggil `next()`.
  - Jika token tidak valid/kedaluwarsa → `401` (`"Token Invalid"`).
- **`ValidateMiddleware.js`**:
  - Fungsi `validate(schema)` menerima skema Zod dan menjalankan `schema.safeParse(req.body)`.
  - Jika gagal → `400` (`"Data tidak valid"`) beserta array `errors: [{ field, message }]`.
  - Jika berhasil → menimpa `req.body = result.data` dan memanggil `next()`.

### 3. Query Helper (`src/helper/`)
Semua operasi CRUD sederhana wajib menggunakan helper yang sudah tersedia (prepared statements `?` untuk mencegah SQL injection):

| Helper | Fungsi | Parameter Utama |
| :--- | :--- | :--- |
| `fetchRecords.js` (`fetchRecord`) | `SELECT` banyak baris | `{ table, select = "*", where = {}, orderBy = "", groupBy = "", limit = null }` |
| `fetchRow.js` (`fetchRow`) | `SELECT` 1 baris (`LIMIT 1`) | `{ table, select = "*", where = {} }` (return `rows[0] \|\| null`) |
| `insertRecord.js` | `INSERT` 1 baris | `(table, data, executor = db)` |
| `insertBatch.js` | `INSERT` banyak baris sekaligus | `(table, dataArray, executor = db)` |
| `updateRecord.js` | `UPDATE` data berdasarkan `where` | `(table, data, where, executor = db)` |
| `deleteRecord.js` | `DELETE` data berdasarkan `where` | `(table, where, executor = db)` |
| `countRecord.js` | `SELECT COUNT(*) AS total` | `(table, where = {})` |
| `queryRunner.js` (`runQuery`, `getLastQuery`) | Raw query + menyimpan log query terakhir | `(sql, values = [])` |

> **Catatan Transaksi**: Helper `insertRecord`, `insertBatch`, `updateRecord`, dan `deleteRecord` memiliki parameter opsional `executor = db`. Jika operasi melibatkan lebih dari satu tabel (contoh: `UserModel.addMasterUser` yang insert ke `user` dan `user_profile`), gunakan `const connection = await pool.getConnection()`, jalankan `beginTransaction()`, teruskan `connection` sebagai `executor`, lalu `commit()` / `rollback()`, dan wajib `connection.release()` di blok `finally`.

### 4. Pola View vs Tabel di Database
Template ini memisahkan sumber baca dan tulis pada beberapa modul:
- **Operasi Baca (`SELECT`)**: Membaca dari **MySQL View** yang sudah melakukan `JOIN` antar tabel master, seperti:
  - `v_masteruser`
  - `v_mastermenu`
  - `v_masterbagian`
  - `v_masterjabatan`
  - `v_masterunitkerja`
  - `v_permissionuser`
- **Operasi Tulis (`INSERT` / `UPDATE` / `DELETE`)**: Menulis langsung ke tabel fisik (`user`, `user_profile`, `menu`, `role_permission`, `master_divisi`, `master_bagian`, `master_jabatan`, `master_unitkerja`, `master_groupuker`).

---

## Setup & Menjalankan Project

### 1. Prasyarat
- Node.js v22+ dan npm
- MySQL Server 8+
- (Opsional) Docker

### 2. Instalasi Dependencies
```bash
npm install
```

### 3. Konfigurasi Environment (`.env`)
Buat atau sesuaikan file `.env` di root project:
```env
APP_NAME=admin-v1
APP_PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=admin-v1

JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=1h
```

Jika menggunakan `sequelize-cli`, sesuaikan juga `config/config.json` sesuai kredensial database lokal/container Anda.

### 4. Setup Database
**Opsi A — Import SQL Dump (Direkomendasikan untuk template lengkap):**
Import file `database/admin-v1-2026-12-17.sql` ke database MySQL Anda. File ini sudah mencakup seluruh tabel, data awal, dan **MySQL Views (`v_*`)** yang dibutuhkan oleh model.

**Opsi B — Sequelize Migration:**
```bash
npx sequelize-cli db:migrate
```
> **Penting**: File migrasi di `migrations/` hanya membuat tabel dasar. Jika menggunakan Opsi B, pastikan View (`v_masteruser`, `v_mastermenu`, dll.) dari `database/admin-v1-2026-12-17.sql` juga dibuat agar query pada Model berjalan normal.

### 5. Menjalankan Server
- **Mode Development (dengan nodemon):**
  ```bash
  npm run dev
  ```
- **Mode Production:**
  ```bash
  npm start
  ```
- **Menggunakan Docker:**
  ```bash
  docker build -t admin-v1-nodejs .
  docker run -p 3000:3000 --env-file .env admin-v1-nodejs
  ```

---

## SOP Pembuatan Modul Baru (Standar Seragam Developer)

Agar seluruh kode tetap konsisten, ikuti **6 langkah berikut** setiap kali membuat modul baru (misalnya modul `Produk` dengan tabel `master_produk`):

### Langkah 1: Buat Tabel Database (Migration / SQL)
Buat migrasi baru dengan `sequelize-cli` atau SQL dengan kolom audit standar:
- Primary key: `id_<modul>`
- Audit columns: `created_at`, `created_by`, `updated_at`, `updated_by`
- Jika modul membutuhkan `JOIN` berulang untuk ditampilkan, buat MySQL View `v_master<modul>`.

### Langkah 2: Buat Validation Schema (`src/validations/<Modul>/<Modul>Validation.js`)
Gunakan `zod` untuk memvalidasi payload `req.body` (wajib untuk endpoint `POST` / `PATCH` yang menerima input kompleks):
```js
import { z } from "zod";

export const createProdukSchema = z.object({
  namaProduk: z.string().min(2, "Nama produk minimal 2 karakter"),
  kodeProduk: z.string().min(1, "Kode produk wajib diisi"),
  createdBy: z.string().optional(),
});
```

### Langkah 3: Buat Model (`src/models/<Modul>/<Modul>Model.js`)
Gunakan helper dari `src/helper/` dan ekspor seluruh fungsi sebagai objek `default`:
```js
import fetchRecord from "../../helper/fetchRecords.js";
import fetchRow from "../../helper/fetchRow.js";
import insertRecord from "../../helper/insertRecord.js";
import updateRecord from "../../helper/updateRecord.js";
import deleteRecord from "../../helper/deleteRecord.js";

async function getAllProduk() {
  return await fetchRecord({
    table: "master_produk",
    orderBy: "id_produk ASC",
  });
}

async function getProdukById(id) {
  return await fetchRow({
    table: "master_produk",
    where: { id_produk: id },
  });
}

async function addProduk(data) {
  return await insertRecord("master_produk", {
    nama_produk: data.namaProduk,
    kode_produk: data.kodeProduk,
    created_by: data.createdBy,
    created_at: data.createdAt || new Date(),
  });
}

async function updateProduk(id, data) {
  return await updateRecord(
    "master_produk",
    {
      nama_produk: data.namaProduk,
      kode_produk: data.kodeProduk,
      updated_by: data.updatedBy,
    },
    { id_produk: id }
  );
}

async function deleteProduk(id) {
  return await deleteRecord("master_produk", { id_produk: id });
}

export default {
  getAllProduk,
  getProdukById,
  addProduk,
  updateProduk,
  deleteProduk,
};
```

### Langkah 4: Buat Service (`src/services/<Modul>/<Modul>Service.js`)
Tempatkan logika bisnis, validasi tambahan (misal cek duplikasi), atau transformasi data di sini:
```js
import ProdukModel from "../../models/Produk/ProdukModel.js";

async function getAllProduk() {
  return await ProdukModel.getAllProduk();
}

async function getProdukById(id) {
  return await ProdukModel.getProdukById(id);
}

async function addProduk(data) {
  return await ProdukModel.addProduk(data);
}

async function updateProduk(id, data) {
  return await ProdukModel.updateProduk(id, data);
}

async function deleteProduk(id) {
  return await ProdukModel.deleteProduk(id);
}

export default {
  getAllProduk,
  getProdukById,
  addProduk,
  updateProduk,
  deleteProduk,
};
```

### Langkah 5: Buat Controller (`src/controllers/<Modul>/<Modul>Controller.js`)
Tangkap request, panggil Service, dan kembalikan response dengan format JSON standar:
```js
import ProdukService from "../../services/Produk/ProdukService.js";

async function getAllProduk(req, res) {
  try {
    const data = await ProdukService.getAllProduk();
    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Produk berhasil didapatkan",
      data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error " + err.message,
      data: null,
    });
  }
}

async function addProduk(req, res) {
  try {
    const data = {
      ...req.body,
      createdBy: req.user?.username || req.body.createdBy,
    };
    await ProdukService.addProduk(data);
    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Produk berhasil ditambahkan",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error " + err.message,
    });
  }
}

// Implementasikan getProdukById, updateProduk, deleteProduk dengan pola yang sama...

export default {
  getAllProduk,
  addProduk,
};
```

### Langkah 6: Buat Route & Daftarkan di `src/app.js`
Buat `src/routes/<Modul>/<Modul>Routes.js`:
```js
import express from "express";
import AuthMiddleware from "../../middlewares/AuthMiddleware.js";
import { validate } from "../../middlewares/ValidateMiddleware.js";
import { createProdukSchema } from "../../validations/Produk/ProdukValidation.js";
import ProdukController from "../../controllers/Produk/ProdukController.js";

const router = express.Router();

router.get("/", AuthMiddleware, ProdukController.getAllProduk);
router.post(
  "/addProduk",
  AuthMiddleware,
  validate(createProdukSchema),
  ProdukController.addProduk
);

export default router;
```

Lalu daftarkan di `src/app.js`:
```js
import ProdukRoutes from "./routes/Produk/ProdukRoutes.js";
// ...
app.use("/api/Produk", ProdukRoutes);
```

---

## Standar Format Response & Error Handling

Seluruh endpoint **wajib** mengembalikan struktur JSON yang seragam:

**Sukses (`200`):**
```json
{
  "success": true,
  "responseCode": 200,
  "responseMessage": "Pesan sukses yang jelas",
  "data": {}
}
```
*(Properti `data` boleh dihilangkan pada operasi `POST`/`PATCH`/`DELETE` jika tidak mengembalikan payload).*

**Validasi Gagal (`400` - dari `ValidateMiddleware`):**
```json
{
  "success": false,
  "responseCode": 400,
  "responseMessage": "Data tidak valid",
  "errors": [
    {
      "field": "username",
      "message": "Username minimal 3 karakter"
    }
  ]
}
```

**Unauthorized / Token Invalid (`401` - dari `AuthMiddleware` / `AuthController`):**
```json
{
  "success": false,
  "responseCode": 401,
  "responseMessage": "UnAuthorized User"
}
```

**Server Error (`500`):**
```json
{
  "success": false,
  "responseCode": 500,
  "responseMessage": "Internal Server Error <detail_error>",
  "data": null
}
```

---

## Daftar Endpoint API

Semua endpoint di bawah prefix `/api` menggunakan `AuthMiddleware` (Header `Authorization: Bearer <token>`), kecuali `POST /api/Auth/Login` dan `POST /api/MasterUser/addMasterUser`.

| Modul | Base Prefix | Endpoint |
| :--- | :--- | :--- |
| **Auth** | `/api/Auth` | `POST /Login` |
| **MasterMenu** | `/api/MasterMenu` | `GET /`, `GET /getParentMenu`, `GET /getMenuById/:id`, `POST /addMenu`, `PATCH /updateMenu/:id`, `DELETE /deleteMenu/:id` |
| **GroupUker** | `/api/GroupUker` | `GET /`, `GET /getGroupUkerbyId/:id`, `POST /addGroupUker`, `PATCH /updatedGroupUker/:id`, `DELETE /deleteGroupUker/:id` |
| **UnitKerja** | `/api/UnitKerja` | `GET /`, `GET /getUnitKerjabyId/:id`, `POST /AddUnitKerja`, `PATCH /updateUnitKerja/:id`, `DELETE /deleteUnitKerja/:id` |
| **Divisi** | `/api/Divisi` | `GET /`, `GET /getDivisibyId/:id`, `POST /createDivisi`, `PATCH /updateDivisi/:id`, `DELETE /deleteDivisi/:id` |
| **Bagian** | `/api/Bagian` | `GET /`, `GET /getBagianbyId/:id`, `POST /addBagian`, `PATCH /updateBagian/:id`, `DELETE /deleteBagian/:id` |
| **Jabatan** | `/api/Jabatan` | `GET /`, `GET /getJabatanbyId/:id`, `POST /addJabatan`, `PATCH /updateJabatan/:id`, `DELETE /deleteJabatan/:id` |
| **MasterUser** | `/api/MasterUser` | `GET /`, `GET /getMasterUserById/:id`, `GET /cekUsername/:username`, `POST /addMasterUser`, `PATCH /updateMasterUser/:id`, `PATCH /isActive/:id`, `DELETE /deleteUser/:id` |
| **Permission** | `/api/Permission` | `GET /getAllMenuByUser/:id`, `GET /:id`, `GET /PermissionUserSetting/getAllPermissionMenu/:idJabatan`, `PATCH /PermissionUserSetting/updatePermissionUser/:idJabatan` |

---

## Checklist Developer

Sebelum melakukan commit atau pull request, pastikan:
- [ ] Penamaan folder & file mengikuti pola `<NamaModul>/<NamaModul><Layer>.js` (PascalCase).
- [ ] Menggunakan ES Modules (`import ... from "...js"` dengan ekstensi `.js`).
- [ ] Route terproteksi sudah memasang `AuthMiddleware`.
- [ ] Input request `POST`/`PATCH` memiliki validasi Zod (`validate(schema)`).
- [ ] Query database menggunakan `src/helper/` atau parameterized query `?` (dilarang string concatenation langsung pada SQL).
- [ ] Operasi multi-tabel menggunakan transaksi (`pool.getConnection()`, `beginTransaction()`, `commit()`, `rollback()`, `release()`).
- [ ] Format response JSON konsisten (`success`, `responseCode`, `responseMessage`, `data`).
- [ ] Endpoint baru sudah diuji dan ditambahkan ke `collection/api-admin-v1.postman_collection.json`.
