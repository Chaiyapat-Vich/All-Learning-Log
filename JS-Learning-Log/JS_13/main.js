// var ตัวแปรแบบเก่าไม่นิยมแล้ว มันไม่แจ้งหากใช้ชื่อตัวแปรซ้ำ Let ดีกว้า

var x = 1;
var x = 2;

let y = 1;

const z = 3;

console.log(x);
console.log(y);
console.log(z);

//global scope ข้างนอกใช้ได้ทั้ว

//local scope ใน {} ใช้ได้แค่ ในกรอบ

{
    let y = 4
    console.log(y);
}

console.log(y);
console.log("---------------");

var A = 1; //funtion scope
let B = 2; //block scope
const C = 3; //block scope

console.log(`global: ${A}`);
console.log(`global: ${B}`);
console.log(`global: ${C}`);

function myFunc() {
    var A = 5;
    let B = 6;
    const C = 7;
    
    console.log(`func: ${A}`);
    console.log(`func: ${B}`);
    console.log(`func: ${C}`);
    
    {   
        var A = 8;
        let B = 9;
        const C = 10;  
        console.log(`block: ${A}`);
        console.log(`block: ${B}`);
        console.log(`block: ${C}`);
    }

    console.log(`funcB: ${A}`);
        console.log(`funcB: ${B}`);
        console.log(`funcB: ${C}`);
}


myFunc();


