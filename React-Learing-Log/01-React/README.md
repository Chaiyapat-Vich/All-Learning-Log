<<<<<<< HEAD
# React 19 + Vite Learning Log

บันทึกการเรียนรู้การพัฒนาเว็บแอปพลิเคชันด้วย **React 19** และ **Vite** ผ่านการทำมินิแอปจัดการข้อมูลประชากร พร้อมระบบสลับธีม `light` / `dark` และบันทึกค่าธีมลง `localStorage`

*(หมายเหตุ: โค้ดใน repo นี้เป็น snapshot ระหว่างเรียนที่ยังอยู่ระหว่างการพัฒนาและเก็บรายละเอียดเพิ่มเติม)*

## Tech Stack
- **Frontend:** React 19, Vite, JavaScript (JSX)
- **Styling:** CSS3, CSS Variables, Glassmorphism
- **Icons:** React Icons
- **Tooling:** Git, GitHub, VS Code

## What I Built & Learned

### 1. State, Props & Component Structure
- สร้าง state พื้นฐาน (`age`, `theme`) และ array state (`data`) พร้อมกำหนด `key` (`item.id`) ใน `Population` เพื่อส่งต่อไปยัง `User`
- แยก UI ออกเป็น components (`Header`, `AddForm`, `Population`, `User`) และส่งต่อข้อมูลหรือฟังก์ชันผ่าน `props`
- เพิ่มฟีเจอร์ลบรายการประชากรด้วย `.filter()` และควบคุมการซ่อน/แสดงรายการด้วย boolean state (`show`) ใน `Population`

### 2. Form Handling & Unique IDs
- ผูก input (`name`) และ `select` (`gender`) ใน `AddForm` เข้ากับ state แบบ controlled component
- ป้องกันการรีเฟรชหน้าเมื่อกด submit ด้วย `e.preventDefault()` และปิดปุ่มบันทึกเมื่อยังไม่ได้กรอกชื่อด้วย `name.trim() === ""`
- เปลี่ยนการสร้าง `id` เป็น `crypto.randomUUID()` เพื่อลดโอกาสเกิด `id` ซ้ำเมื่อมีการลบแล้วเพิ่มข้อมูลใหม่

### 3. Theme Toggle (`light` / `dark`), `useEffect` & `localStorage`
- เก็บสถานะ `theme` ไว้ใน `App` และส่ง `theme` กับ `setTheme` ไปให้ `Header` เพื่อสลับโหมดสว่าง/มืด พร้อมแสดงไอคอนจาก React Icons
- ใช้ `useEffect` บันทึกค่า `theme` ลง `localStorage` (`"mode"`) ทุกครั้งที่เปลี่ยนค่า และดึงค่าจาก `localStorage` มาใช้เป็นค่าเริ่มต้นเมื่อเปิดหน้าเว็บใหม่

## Bugs Encountered & Current Notes
- **เรียก `setState` ใน `onClick` ผิดรูปแบบ:** เคยเขียน `onClick={setTheme(...)}` แบบเรียกตรงๆ จนรันทันทีตอน render จึงเปลี่ยนเป็น arrow function `() => setTheme(...)` เพื่อให้ทำงานเฉพาะตอนคลิก
- **การส่งและรับ Props:** เคยเจอเคส prop ชื่อไม่ตรงกันหรือไม่ได้ส่ง prop ทำให้ `setData` เป็น `undefined` ตอนกด submit ฟอร์ม จึงปรับการส่ง props ใน `App` ให้ตรงกัน
- **พื้นหลังธีมกับขอบด้านล่าง:** เคยเจอขอบขาวด้านล่างสุดตอนสลับธีม จึงจัดสไตล์ธีมผ่าน class ของ `theme` และปรับพื้นหลังให้รองรับโหมดสว่าง/มืด
- **จุดที่ตั้งใจจะปรับต่อในรอบถัดไป:**
  - เก็บรายการประชากร (`data`) ลง `localStorage` เพิ่มเติม
  - เก็บรายละเอียดเล็กๆ ในโค้ด เช่น ข้อความปุ่ม `"เพื่ม"` ใน `App.jsx`, เครื่องหมายคำพูดรอบ `"Dark"` / `"Light"` ใน `Header.jsx`, การ `.trim()` ค่าก่อนบันทึกใน `AddForm.jsx` และการใช้ functional updater (`prev => ...`)

## How to Run Locally
```bash
npm install
npm run dev
=======
Not finish
>>>>>>> 1bea8ecca022685df802b172f0365f10f48815db
