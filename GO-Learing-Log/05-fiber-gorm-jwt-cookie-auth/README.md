# Book Management API with JWT Cookie Authentication

REST API สำหรับจัดการข้อมูลหนังสือ (`/books`) พร้อมระบบสมัครสมาชิก (`/register`) และเข้าสู่ระบบ (`/login`) พัฒนาด้วย **Go**, **Fiber**, **GORM** และ **PostgreSQL** โดยใช้ **JWT** ที่เก็บลงใน **HTTP Cookie** (`HttpOnly`) ร่วมกับ **Middleware** เพื่อควบคุมสิทธิ์การเข้าถึง route ที่เกี่ยวข้องกับข้อมูลหนังสือ

## Key Features & Technical Highlights

* **Database ORM & Schema Migration (`GORM`):** ออกแบบโมเดลข้อมูลด้วย Go Struct และใช้ `gorm.Model` (`ID`, `CreatedAt`, `UpdatedAt`, `DeletedAt`) พร้อม `AutoMigrate` เพื่อสร้างและอัปเดตตารางบน PostgreSQL รวมถึงรองรับ Soft Delete และเปิด SQL Query Logging เพื่อตรวจสอบคำสั่งฐานข้อมูลระหว่างพัฒนา
* **Password Security (`bcrypt`):** แฮชรหัสผ่านของผู้ใช้ด้วย `bcrypt.GenerateFromPassword` ตอนสมัครสมาชิก และตรวจสอบความถูกต้องด้วย `bcrypt.CompareHashAndPassword` ตอนเข้าสู่ระบบโดยไม่เก็บรหัสผ่านดิบ
* **JWT in HTTP Cookie:** เมื่อยืนยันตัวตนสำเร็จ ระบบจะสร้าง JWT Token (`HS256`) ที่ระบุ `user_id` และวันหมดอายุ (`exp` 72 ชั่วโมง) โดยอ่านคีย์ลับจาก `JWT_SECRET` และส่งกลับผ่าน Cookie ชื่อ `jwt` แบบ `HttpOnly`
* **Route-Level Middleware Protection:** ใช้ `authRequired` middleware ดึง Cookie `jwt` มาตรวจสอบลายเซ็นและสถานะ token ด้วย `jwt.ParseWithClaims` ก่อนปล่อย request เข้าสู่กลุ่ม route `/books`

## Tech Stack

* **Language:** Go
* **Web Framework:** [Fiber](https://docs.gofiber.io/) (`v2`)
* **ORM & Driver:** [GORM](https://gorm.io/) (`gorm.io/gorm`, `gorm.io/driver/postgres`)
* **Database:** [PostgreSQL](https://www.postgresql.org/)
* **Authentication & Crypto:** `github.com/golang-jwt/jwt/v4`, `golang.org/x/crypto/bcrypt`
* **Configuration:** `github.com/joho/godotenv`

## Project Structure

```text
Go_06/
├── books-model.go        # โมเดล Book และฟังก์ชัน CRUD / ค้นหาข้อมูลผ่าน GORM
├── docker-compose.yml    # คอนฟิกบริการสำหรับรันฐานข้อมูลในสภาพแวดล้อมพัฒนา
├── env.example.env       # ตัวอย่างโครงสร้าง environment variables ของโปรเจกต์
├── go.mod                # รายการ dependencies ของโมดูล Go
├── go.sum                # รายการ checksum ของ dependencies
├── main.go               # ตั้งค่าการเชื่อมต่อ DB, AutoMigrate, Middleware และ API Routes
└── users-model.go        # โมเดล User, การสมัครสมาชิก (bcrypt) และระบบ login ออก JWT