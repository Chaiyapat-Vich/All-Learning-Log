# 02-TailWindCss — React + Vite Learning Log

บันทึกการฝึกหัดใช้งาน **Tailwind CSS v4** ร่วมกับ **React + Vite** ภายใต้ `All-Learning-Log / React-Learning-Log / 02-TailWindCss` โดยอ้างอิงแนวทางพื้นฐานจากคอร์ส *Tailwind CSS v4 for Beginners | Full Course 2026* ของช่อง *Coder Coder* และนำมาปรับโครงสร้างเป็น Component ใน React

## Live Demo
- GitHub Pages: [https://chaiyapat-vich.github.io/All-Learning-Log/React-Learning-Log/02-TailWindCss/]

## โครงสร้างไฟล์หลักที่ทำ
- `src/App.jsx` — หน้าหลักและการจัดเลย์เอาต์ของแอป
- `src/Header.jsx` — คอมโพเนนต์ส่วนหัว
- `src/Card.jsx` & `src/Card02.jsx` — คอมโพเนนต์การ์ด
- `src/index.css` — นำเข้า Tailwind CSS v4 และตั้งค่าสไตล์เพิ่มเติม
- `public/` & `src/assets/` — ไฟล์รูปภาพและไอคอนประกอบหน้าเว็บ
- `vite.config.js` — ตั้งค่า plugin ของ React และ Tailwind CSS v4 รวมถึง `base` สำหรับ GitHub Pages

## สรุปสิ่งที่ได้ทดลองทำ
- ติดตั้งและเชื่อมต่อ `@tailwindcss/vite` ในโปรเจกต์ React + Vite
- ทดลองจัดเลย์เอาต์และแยกส่วน UI ออกเป็น Component
- ทดลองใช้ `@theme`, `@layer base`, `@layer components` ร่วมกับ `@apply`, `@utility` รวมถึง `even:` และ `after:`
- ตั้งค่า `base` ใน `vite.config.js` และรัน build เพื่อเตรียมเผยแพร่บน GitHub Pages