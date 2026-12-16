# Go Basics & Local Package Learning Log

บันทึกการเรียนรู้พื้นฐานภาษา **Go** และการใช้งาน **local package** (`Go_01/calculator`) โดยรวบรวมโน้ตสรุปและตัวอย่างโค้ดทดลองไว้ในไฟล์เดียว

## สิ่งที่ฝึกทำและจดโน้ตในไฟล์นี้
- โครงสร้างโปรแกรม Go (`package main`, `import`, `func main()`) และคอมเมนต์แบบบรรทัดเดียว (`//`) / หลายบรรทัด (`/* ... */`)
- ชนิดข้อมูลพื้นฐาน (`bool`, `int`/`uint` ตามขนาด bit, `float32`/`float64`, `string`) และ zero value
- การประกาศตัวแปร (`var` และ short declaration `:=`) รวมถึงค่าคงที่ (`const`)
- การแสดงผลด้วย `fmt.Println` และ `fmt.Printf` (format verb เช่น `%v`, `%T`)
- ตัวดำเนินการคณิตศาสตร์ (`+`, `-`, `*`, `/`, `%`) และตัวดำเนินการเปรียบเทียบ (`==`, `!=`, `<`, `>`, `<=`, `>=`)
- การรับค่าผ่าน `fmt.Scanf` รวมถึงโน้ตเปรียบเทียบพฤติกรรม `Scan`, `Scanf`, `Scanln`
- โครงสร้างเงื่อนไข `if-else` และ `switch` (รวมถึง `fallthrough`)
- โครงสร้างข้อมูล `array`, `slice` (พร้อม `append` และ slice expression `[:]`), และ `map`
- การวนซ้ำด้วย `for` (แบบนับรอบ, `continue`/`break`, และ `for ... range` กับ slice และ map)
- การเขียนฟังก์ชัน (คืนค่าหลายค่า, variadic function `...int`), การประกาศ `struct` (`ProductList`), และการเรียกใช้ local package (`calculator.Add`)

## โครงสร้างไฟล์หลัก
- `main.go` — โค้ดสรุปและทดลองไวยากรณ์พื้นฐานของ Go รวมถึงเรียกใช้งาน `calculator.Add`
- `calculator/` — โฟลเดอร์ local package ที่ถูก import เข้ามาใน `main.go`
- `go.mod` — กำหนด module (`Go_01`) และเวอร์ชัน Go ของโปรเจกต์
- `README.md` — สรุปหัวข้อที่ฝึกทำและวิธีรัน

## วิธีรันทดลอง
1. เปิด terminal ที่โฟลเดอร์ของโปรเจกต์นี้ (ที่มี `go.mod` และ `main.go` อยู่)
2. รันคำสั่ง:
   ```bash
   go run .
   ```
3. กรอกค่าคะแนนเมื่อโปรแกรมขึ้นข้อความ `ใส่คะแนน :` เพื่อทดสอบเงื่อนไข `if-else` และ `switch`

## โน้ตจุดสังเกตจากการทบทวน
- `arr_name := [2]string{"Somchai,Somwan"}` ใส่สตริงเดียวที่มีจุลภาคอยู่ข้างใน จึงมีสมาชิกจริง 1 ตัว (`len` เป็น `1` ไม่ใช่ `2`)
- การใช้ `fmt.Scanf` อาจมีผลกับตัวขึ้นบรรทัดใหม่ใน input buffer เมื่อรันต่อกับ `Println`/`Scanln`
- มีจุดพิมพ์สะกดเล็กน้อยที่จำไว้ทบทวนได้ เช่น ชื่อฟิลด์ `catagory` ใน `ProductList` และการใช้ `println` สลับกับ `fmt.Println`