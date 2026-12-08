# Go Fiber REST API, JWT Auth & Middleware Learning Log

บันทึกการฝึกหัดสร้าง HTTP server และ REST API ด้วย **Fiber** (`github.com/gofiber/fiber/v2`) พร้อมการยืนยันตัวตนด้วย **JWT**, การเขียน **Middleware**, การโหลดค่าจาก `.env`, การเรนเดอร์ HTML template (`./views`) และการจัดการเส้นทางอัปโหลดไฟล์ (`./uploads`)

## สิ่งที่ฝึกทำในโฟลเดอร์นี้
- สร้าง REST API เบื้องต้นสำหรับ resource `books` (`GET /books`, `GET /books/:id`, `POST /books`, `PUT /books/:id`, `DELETE /books/:id`) โดยเก็บข้อมูลชั่วคราวใน slice
- ทำ endpoint `POST /login` เพื่อตรวจสอบผู้ใช้และออก **JWT** (`github.com/golang-jwt/jwt/v4` และ `github.com/gofiber/jwt/v2`)
- เขียน middleware ตรวจสอบสิทธิ์ (`role`) ก่อนเข้าถึงเส้นทางที่ป้องกันไว้
- โหลดตัวแปรสภาพแวดล้อมด้วย `github.com/joho/godotenv` (`godotenv.Load()` และ `os.Getenv(...)`)
- ทดลองใช้งาน route เสริม เช่น `/upload`, `/test-html` (ผ่าน `./views`), และ `/config`

## โครงสร้างไฟล์หลัก
- `main.go` — ตั้งค่า Fiber app, middleware, routes และ endpoint `/login`
- `book.go` — handler ของ resource `books` และเส้นทางอื่น ๆ ที่เรียกใช้จาก `main.go`
- `go.mod` / `go.sum` — รายการ dependency ของโปรเจกต์
- `views/` — ไฟล์ HTML template สำหรับเรนเดอร์หน้าเว็บ
- `uploads/` — โฟลเดอร์ปลายทางสำหรับไฟล์ที่อัปโหลด
- `.env.example` — ตัวอย่างตัวแปรสภาพแวดล้อม (ให้ก๊อปเป็น `.env` ก่อนรัน)
- `README.md` — สรุปการเรียนรู้และวิธีรัน

## วิธีรันทดลอง
1. สร้างไฟล์ `.env` จาก `.env.example` แล้วกำหนดค่าให้ครบ:
   ```bash
   cp .env.example .env
   ```
   (บน Windows PowerShell / CMD สามารถใช้ `copy .env.example .env`)
2. ติดตั้ง/ซิงก์ dependency แล้วรันโปรแกรม:
   ```bash
   go mod tidy
   go run .
   ```
3. ทดสอบเรียกใช้งานผ่านพอร์ต `:8080` (เช่น `POST /login` เพื่อรับ token แล้วแนบ `Authorization: Bearer <token>` ไปเรียก endpoint ที่อยู่หลัง JWT middleware)

## โน้ตจุดที่เรียนรู้และข้อสังเกตจากการทดลอง
- ใน `login()` ปัจจุบันกำหนด `claims["role"] = "admin"` ไว้สำหรับทดสอบสิทธิ์ — หากต้องการทดสอบเคสผู้ใช้ทั่วไป (`member`) ที่ถูกบล็อกโดย middleware ต้องแยกการกำหนด role ให้ชัดเจน
- โค้ดเรียก `godotenv.Load()` ตอนเริ่ม `main()` จึงต้องมีไฟล์ `.env` อยู่ก่อนรัน และไม่ควรอัปไฟล์ `.env` จริงขึ้น GitHub
- ควรตรวจสอบความถูกต้องของชื่อฟังก์ชัน handler ใน `main.go` และ `book.go` ให้ตรงกันทุกจุดเมื่อนำโค้ดมาจัดระเบียบใหม่