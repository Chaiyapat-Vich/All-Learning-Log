# Go Fiber + PostgreSQL CRUD — Learning Log

บันทึกการเรียนรู้และทดลองทำ REST API แบบ CRUD สำหรับข้อมูลสินค้า (`Product`) ด้วยภาษา [Go](https://go.dev/), เว็บเฟรมเวิร์ก [Fiber v2](https://gofiber.io/) และฐานข้อมูล [PostgreSQL](https://www.postgresql.org/) ผ่าน `database/sql` + `github.com/lib/pq` พร้อมสภาพแวดล้อมจำลองด้วย [Docker Compose](https://docs.docker.com/compose/) และการทดสอบยิง API ด้วย [Postman](https://www.postman.com/) (อ้างอิงจาก GoAPI Essential - EP. 4)

## โครงสร้างโปรเจกต์ (`Go_05`)

```text
Go_05/
├── CRUD-database.go     # การเชื่อมต่อ PostgreSQL (*sql.DB) และฟังก์ชัน CRUD ของ Product
├── docker-compose.yml   # ตั้งค่า container สำหรับ PostgreSQL 16 และ pgAdmin 4
├── go.mod               # รายการ module และ dependency ของโปรเจกต์
├── go.sum               # Checksum ของ dependency ที่ใช้งาน
└── main.go              # จุดเริ่มต้นโปรแกรม (main), ตั้งค่า Fiber และ HTTP handlers
```

## Tech Stack & Services

* **Language:** [Go](https://go.dev/)
* **Web Framework:** [Fiber v2](https://gofiber.io/)
* **Database:** [PostgreSQL](https://www.postgresql.org/) (`postgres:16`, container `postgresAndFiber`, port `5432`)
* **Database Driver:** `database/sql` + `github.com/lib/pq`
* **Database UI:** [pgAdmin 4](https://www.pgadmin.org/) (`dpage/pgadmin4:latest`, container `pgadmin_go05`, port `5050` -> container port `80`)
* **API Testing:** [Postman](https://www.postman.com/)

## ขั้นตอนการรันโปรเจกต์

1. เปิด [Docker Desktop](https://www.docker.com/products/docker-desktop/) แล้วรันฐานข้อมูลและ pgAdmin ในโฟลเดอร์โปรเจกต์:

```bash
docker compose up -d
```

2. ตรวจสอบและซิงก์ Go module:

```bash
go mod tidy
```

3. สร้างตาราง `products` ในฐานข้อมูล `mydatabase` (ผ่าน pgAdmin ที่ `http://localhost:5050` หรือ `psql`):

```sql
CREATE TABLE IF NOT EXISTS public.products (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    price INTEGER NOT NULL
);
```

4. รันเซิร์ฟเวอร์ Fiber (ที่พอร์ต `8080`):

```bash
go run .
```

## API Endpoints & การทดสอบยิงด้วย Postman

Base URL: `http://localhost:8080`

| Method | Endpoint | หน้าที่ | ตัวอย่าง Body / คาดหวังผลลัพธ์ |
| :--- | :--- | :--- | :--- |
| `GET` | `/products` | ดึงรายการสินค้าทั้งหมด | ไม่ต้องส่ง Body -> ได้ JSON array ของสินค้า (`200 OK`) |
| `GET` | `/product/:id` | ดึงสินค้าตาม `id` (เช่น `/product/1`) | ไม่ต้องส่ง Body -> ได้ JSON ของสินค้า 1 ชิ้น หรือ `400` / error หากไม่พบหรือ `id` ไม่ใช่ตัวเลข |
| `POST` | `/product` | สร้างสินค้าใหม่จาก JSON Body | เลือก **Body -> raw -> JSON** แล้วส่ง `{"name": "Keyboard", "price": 1500}` |
| `PUT` | `/product/:id` | แก้ไขสินค้าตาม `id` (เช่น `/product/1`) | เลือก **Body -> raw -> JSON** แล้วส่ง `{"name": "Mechanical Keyboard", "price": 2200}` |
| `DELETE` | `/product/:id` | ลบสินค้าตาม `id` (เช่น `/product/1`) | ไม่ต้องส่ง Body -> ได้ status `204 No Content` เมื่อสำเร็จ |

### เช็กลิสต์ก่อนยิง Request ใน Postman
* ตรวจสอบว่า `go run .` กำลังทำงานอยู่และไม่มี error ก่อนถึง `app.Listen(":8080")`
* สำหรับ `POST` และ `PUT` ให้ตั้งค่า **Body** เป็น **raw** และเลือกประเภทเป็น **JSON** เพื่อส่งค่า `name` (string) และ `price` (number/int) ให้ตรงกับ struct `Product`
* ทดสอบเคสผิดพลาด (Negative Test) ด้วย เช่น ยิง `/product/abc` เพื่อดูการดัก `strconv.Atoi` หรือส่ง JSON ผิดรูปแบบเพื่อดูการดัก `c.BodyParser`

## Learning Log — สิ่งที่ได้เรียนรู้และจุดที่พบระหว่างทำ

* **การแยกไฟล์ใน `package main`:** แยกชั้นทำงานฐานข้อมูลไปไว้ใน `CRUD-database.go` และเก็บ HTTP handler กับ `main()` ไว้ใน `main.go` ภายใต้ `package main` เดียวกัน แล้วรันด้วย `go run .`
* **การจัดการ Module กับ `go.mod` / `go.sum`:** เรียนรู้การเพิ่ม/ถอด dependency ด้วย `go get` และการซิงก์โมดูลให้ตรงกับโค้ดจริงด้วย `go mod tidy` รวมถึงการรีสตาร์ท Go Language Server ใน VS Code เมื่อ editor ค้างสถานะเก่า
* **Struct Tag กับ Fiber:** ใช้ tag `` `json:"..."` `` บน struct `Product` เพื่อจับคู่ฟิลด์ข้อมูลกับ JSON ตอนรับ body (`c.BodyParser`) และส่งผลลัพธ์กลับ (`c.JSON`)
* **ตัวแปร `err` ใน Go:** เข้าใจการใช้ `:=` ร่วมกับตัวแปรใหม่เพื่อ reuse `err` ใน scope เดียวกัน และระวังการเรียก `c.BodyParser` ซ้ำหรือลืมเช็ก error ใน handler
* **การรับส่งข้อมูลตอนสร้าง (`POST`):** เข้าใจเหตุผลของการคืน JSON response กลับไปให้ฝั่งผู้เรียก API พร้อมข้อสังเกตกรณีไม่ได้ใช้ `RETURNING` ทำให้ `ID` ใน response ยังไม่สะท้อนค่าที่ DB สร้างให้จริง
* **Docker Compose สำหรับ Local Dev:** ใช้ `docker-compose.yml` เพื่อเปิด `postgresAndFiber` และ `pgadmin_go05` พร้อม volume `postgres_data` เก็บข้อมูลถาวร
* **การทดสอบ API ด้วย Postman:** ฝึกยิงครบทั้ง 5 method/endpoint และตรวจสอบทั้ง response body และ HTTP status code