# Tailwind CSS v4 + React (Vite) — Learning Log

บันทึกการฝึกหัดใช้งาน **Tailwind CSS v4** ร่วมกับ **React + Vite** โดยอ้างอิงแนวทางพื้นฐานจากคอร์ส *Tailwind CSS v4 for Beginners | Full Course 2026* ของช่อง *Coder Coder* และนำมาปรับโครงสร้างเป็น Component ใน React[cite: 1]

## Live Demo
- GitHub Pages: `https://chaiyapat-vich.github.io/All-Learning-Log/React-Learning-Log/02-TailWindCss`

## โครงสร้างไฟล์ที่ทำในรอบนี้
- `src/App.jsx` — หน้าหลักและการจัดเลย์เอาต์ของแอป
- `src/Header.jsx` — คอมโพเนนต์ส่วนหัว
- `src/Card.jsx` & `src/Card02.jsx` — คอมโพเนนต์การ์ด
- `src/index.css` — นำเข้า Tailwind CSS v4 และตั้งค่าสไตล์เพิ่มเติม
- `public/` & `src/assets/` — ไฟล์รูปภาพและไอคอนประกอบหน้าเว็บ (`city.jpg`, `hero.png`, `icons.svg` และไฟล์ SVG ต่างๆ)
- `vite.config.js` — ตั้งค่า plugin ของ React และ Tailwind CSS v4 รวมถึง `base` สำหรับ GitHub Pages

## สรุปสิ่งที่ได้ทดลองทำ
- ติดตั้งและเชื่อมต่อ `@tailwindcss/vite` ในโปรเจกต์ React + Vite
- ทดลองจัดเลย์เอาต์และแยกส่วน UI ออกเป็น Component (`Header`, `Card`, `Card02`)
- ทดสอบการจัดวางสไตล์และการเตรียมค่า `base` สำหรับเผยแพร่บน GitHub Pages
```[cite: 1]
