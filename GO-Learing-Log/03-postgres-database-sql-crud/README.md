# Go + PostgreSQL (`database/sql`) CRUD Learning Log

บันทึกการฝึกหัดเชื่อมต่อ **PostgreSQL** ด้วยภาษา Go ผ่าน standard library `database/sql` และ driver `github.com/lib/pq` พร้อมใช้งานร่วมกับ Docker Compose (อ้างอิงจาก GoAPI Essential - EP. 4)

## สิ่งที่ฝึกทำในโฟลเดอร์นี้
- เชื่อมต่อฐานข้อมูล PostgreSQL ด้วย `sql.Open("postgres", ...)` และตรวจสอบด้วย `db.Ping()`
- ใช้งานคำสั่ง CRUD พื้นฐานบนตาราง `public.products` (`id`, `name`, `price`):
  - Create (`INSERT`)
  - Get by ID (`SELECT ... WHERE id = $1`)
  - Get All (`SELECT` + วนลูป `rows.Next()` / `rows.Scan()` และเช็ก `rows.Err()`)
  - Update (`UPDATE`)
  - Delete (`DELETE`)

## โครงสร้างไฟล์หลัก
- `main.go` — โค้ดเชื่อมต่อฐานข้อมูลและทดสอบการทำงาน CRUD
- `go.mod` / `go.sum` — รายการ dependency ของโปรเจกต์ Go
- `docker-compose.yml` — ตั้งค่าสภาพแวดล้อมฐานข้อมูลสำหรับรันทดลอง
- `README.md` — สรุปการเรียนรู้และวิธีรัน

## วิธีรันทดลอง
1. เปิดฐานข้อมูลผ่าน Docker Compose:
   ```bash
   docker compose up -d