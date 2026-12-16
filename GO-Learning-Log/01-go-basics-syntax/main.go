package main

import (
	"Go_01/calculator"
	"fmt" //stand for format
)

func main() {

	// this is single line comment
	/* this is mutilple line comments*/

	fmt.Println("Hello Go!!")
	fmt.Println("Chaiyapat")

	//Data Type

	/*
		----------------------------
		bool (ค่าตรรกศาสตร์)

		zero value: false

		----------------------------
		int int8 int16 int32 int64			(จำนวนเต็ม(บวก, ลบ, ศูนย์) ตามด้วยขนาด Bit ตามนั้น) ส่วนตัวที่ไม่ระบุขึ้นกับสถาปัตยกรรมคอมนั้้นๆ
		uint uint8 uint16 uint32 uint64		(จำนวนเต็มที่เก็บเฉพาะ บวก และ ศูนย์ (unsigned) ตามด้วยขนาด Bit ตามนั้น) ส่วนตัวที่ไม่ได้ระบุขึ้นกับสถาปัตยกรรมคอมนั้่นๆ
		uintptr								(เก็บค่า Bit ของ pointer / address)

		zero value: 0


		----------------------------
		float32		(จำนวนจริง)
		float64

		zero value: 0

		----------------------------
		string		(สายข้อความ)

		zero value: 0

		----------------------------

		นิยามตัวแปร

		Go เป็นภาษาแบบ Static-type คือ ต้องประกาศตัวแปรพร้อมกับชนิดข้อมูลก่อนการใช้งาน มี 2 รูปแบบ
		1.cType Declaration
			-ประกาศตัวแปรพร้อมระบุชนิดข้อมูล
				var<ชื่อตัวแปร><ชนิดข้อมูล>

			Exameple
				var name string
				name= "Chaiyapat"

		2.Type Inference
			-ประกาศตัวแปรแบบให้ค่าข้องข้อมูลให้ เดาให้
				<ชื่อตัวแปร>:=<ค่า>

			Example
				name:="Chaiyapat"

		ตัวแปร Constant ตัวแปรค่าคงที่

	*/

	var myName string
	myName = "Chaiyapat"

	fmt.Println("This is my Name : ", myName)

	yourName := "Somchai"
	fmt.Println("This is your name : ", yourName)

	var myAge int
	myAge = 5
	fmt.Println("This is my age : ", myAge)

	AlpahaAge := 67
	fmt.Println("This is Alpha age : ", AlpahaAge)

	var myBool bool
	myBool = true
	fmt.Println("This is myBool : ", myBool)

	yourBool := false
	fmt.Println("This is yourBool : ", yourBool)

	var myFloat float32
	myFloat = 67.676767676767
	fmt.Println("This is myFloat : ", myFloat)

	yourFloat := 1.1111111
	fmt.Println("This is yourFloat : ", yourFloat)

	const AppName string = "MyGOaPP"
	const Hello = "Hello World"
	const Pi = 3.141559

	//การแสดงชนิดของข้อมูล

	/*
		fmt.Println (Print line) คือ พิมค่าลงไปแต่ละตัวและคั่นด้วยช่องว่างให้อัตโนมัติ รวมถึง ขึ้นบรรทัดใหม่ให้ด้วยเมื่อสิ้นสุด

		fmt.Printf (Print Format) คือ พิมพ์ข้อความตาม Format ที่เราได้วางไว้ โดยไม่ขึ้นบรรทัดใหม่ให้อัตโนมัติ
		เช่น %s %d %f %v %T \n
	*/

	fmt.Println(myName, yourName)

	fmt.Printf("My name is %v \n", myName)
	fmt.Printf("My age is %v \n", myAge)

	fmt.Printf("My data type of myName is : %T \n", myName)
	fmt.Printf("And My data type of myAge is : %T \n", myAge)

	/*
		operator : + - * / %
	*/

	var number_1 int = 10
	var number_2 int = 20

	//อีกแบบ

	var num1 = 5
	var num2 = 6

	fmt.Println(num1 + num2)

	//หรือ

	var N1, N2 = 1, 2

	fmt.Println(N1 + N2)

	var sum int = number_1 + number_2

	fmt.Println("This is value form sum :", sum)
	fmt.Println("This is value form subtraction :", number_2-number_1)
	fmt.Println("This is the multiplication :", number_2*number_1)

	//-------------------------------------------------

	fmt.Println("This is the division :", number_1/number_2)
	fmt.Println("This is the division :", number_2/number_1)

	fmt.Println("This is mod :", number_1%number_2)
	fmt.Println("This is mod :", number_2%number_1)

	//ตัวเปรียบเทียบ == != > < >= <=

	Compare_1, Compare_2, Compare_3 := 10, 10, 20

	fmt.Println("ผลที่ได้ 1 :", Compare_1 == Compare_2)
	fmt.Println("ผลที่ได้ 2 :", Compare_3 == Compare_2)
	fmt.Println("ผลที่ได้ 3 :", Compare_1 < Compare_2)
	fmt.Println("ผลที่ได้ 4 :", Compare_3 > Compare_2)
	fmt.Println("ผลที่ได้ 5 :", Compare_3 >= Compare_1)
	fmt.Println("ผลที่ได้ 6 :", Compare_3 <= Compare_2)
	fmt.Println("ผลที่ได้ 7 :", Compare_1 != Compare_2)
	fmt.Println("ผลที่ได้ 8 :", Compare_3 != Compare_2)

	/*
		การรับค่าเข้า scanf
		fmt.Scanf(string_format, address_list)

		string_format คือ รูปแบบตัวแทนชนิดข้อมูล %s %d %f
		address_list คือ ตัวเก็บข้อมูล

		scan เหมือน cin ตัดที่ช่องว่าง ขึ้นบรรทัดใหม่
		scanf อ่านตามค่าที่เรากำหนด format ไปหากไม่ตรง error
		scanln อ่านจบที่ขึ้น บรรทัดใหม่
	*/

	/* var inputName string
	fmt.Print("พิมพ์ชื่อของคุณ :")
	fmt.Scanf("%s", &inputName)

	fmt.Println(inputName) */

	/* var inputScore int
	fmt.Print("โปรดใส่จำนวนคะแนนของคุณ :")
	fmt.Scanf("%d", &inputScore) */

	//if-else

	var score float32
	fmt.Print("ใส่คะแนน :")
	fmt.Scanf("%f", &score)
	fmt.Println("คะแนน =", score)

	var grade byte

	if score > 80 {
		grade = 'A'
	} else if score > 70 {
		grade = 'B'
	} else if score > 60 {
		grade = 'C'
	} else if score > 50 {
		grade = 'D'
	} else {
		grade = 'F'
	}

	fmt.Println("Grade =", string(grade))

	//switch case

	switch score {
	case 80:
		fmt.Println("เกือบได้ A แล้วเชียว")
	case 70:
		fmt.Println("เกือบได้ B แล้วเชียว")
	case 60:
		fmt.Println("เกือบได้ C แล้วเชียว")
	case 50:
		fmt.Println("เกือบผ่านแล้วเชียว")
		fallthrough
	default:
		fmt.Println("ไม่เกือบเลย ไม่ตก ก็ผ่าน")
	}

	//array

	var arr_number [4]int = [4]int{10, 20, 30, 40}
	arr_name := [2]string{"Somchai,Somwan"}
	arr_zero := [3]int{1}
	arr_init := [...]int{1, 2, 3, 4, 5, 6, 7, 8, 9}

	arr_number[1] = 67

	fmt.Println(arr_zero)
	fmt.Println(arr_init, len(arr_init))

	fmt.Println(len(arr_number))
	fmt.Println(len(arr_name))

	fmt.Println(arr_number)
	fmt.Println(arr_number[0])
	fmt.Println(arr_number[1])
	fmt.Println(arr_number[2])
	fmt.Println(arr_number[3])

	//slice เหมือน vector

	slice_name := []string{"Somchai", "Sonwang"}

	slice_name = append(slice_name, "Somsuk")
	slice_name = append(slice_name, "SomPong")

	fmt.Println(slice_name)
	fmt.Println(slice_name[0])
	fmt.Println(slice_name[1])
	fmt.Println(slice_name[2])

	fmt.Println(slice_name[:])   //เอาหมด
	fmt.Println(slice_name[1:])  //1ถึงท้าย
	fmt.Println(slice_name[:2])  //0 ถึง 2 (ก่อน 2)
	fmt.Println(slice_name[2:3]) //2 ถึง 3 (ก่อน 3)

	//map ใช้ key ในการเข้าถึงข้อมูล คืนค่า value, check := country["JP"]

	var country map[string]string = map[string]string{}
	country["TH"] = "Thailand"
	country["EN"] = "England"

	fmt.Println(country["TH"])

	population := map[string]int{}
	population["TH"] = 70
	population["EN"] = 55

	capital := map[string]string{}
	capital["TH"] = "Bangkok"
	capital["EN"] = "London"

	//loop มี แต่ for

	for count := 1; count <= 10; count++ {
		if count == 5 {
			continue
		}
		fmt.Println(count)
	}

	//break หยุดออก loop continue ไปเริ่มรอบต่อไป

	number := []int{10, 20, 30, 40, 50}

	for index := 0; index < len(number); index++ {
		fmt.Println("Index = ", index, "Value = ", number[index])
	}

	for index, value := range number {
		fmt.Println("Index = ", index, "Value = ", value)
	}

	lang := map[string]string{"TH": "Thailand", "EN": "English"}

	for key, value := range lang {
		fmt.Println("KEY :", key, "Value :", value)
	}

	//ตัวแปรไหนไม่ใช้ใส่ _ มันจะเหมือนถึงที่ไม่ใช้งาน

	//function

	helloWorld()
	sayMyName("KOKO")

	getValue, getString := total(5, 4)
	println(getValue, getString)

	println(summation(10, 20, 30, 40, 50, 60))

	//struct

	product_01 := ProductList{name: "pen", price: 50, catagory: "stationery", discount: 0}
	fmt.Println(product_01)
	fmt.Println(product_01.name)
	fmt.Println(product_01.price)

	//package

	fmt.Println(calculator.Add(5, 6))

}

func helloWorld() {
	fmt.Println("Hello World")
}

func sayMyName(N string) {
	fmt.Println("Hello", N)
}

func total(NumX int, NumY int) (int, string) {
	status := ""
	total := (NumX + NumY)
	if total%2 == 0 {
		status = "คู่"
	} else {
		status = "คี่"
	}
	return total, status
}

//variadic function

func summation(NumZ ...int) int {
	total := 0

	for _, value := range NumZ {
		total += value
	}
	return total
}

type ProductList struct {
	name     string
	price    float64
	catagory string
	discount int
}
