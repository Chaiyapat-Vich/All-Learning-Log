const myNumber = 44;
const myFloat = 42.0;
const myFloat44 = 44.00;
const mySum = 1.5 + 2.3;

const myString = "55";

console.log(myNumber);
console.log(myFloat);
console.log(mySum);
console.log(myString);

console.log(myNumber === myFloat);
console.log(myNumber === myString);
console.log(myNumber === myFloat44);

console.log(myString + 'X');
console.log(myString + 3);

console.log(Number(myString + 3));
console.log(Number(myString + 3) === 553);
console.log(Number("TIME"));
console.log(Number(undefined));
console.log(Number(true));
console.log(Number(false));

console.log(Number.isInteger(myFloat));
console.log(Number.isInteger(myNumber));
console.log(Number.isInteger(myString));

console.log(Number.parseFloat(myNumber));
console.log(Number.parseFloat(myString));
console.log(Number.parseFloat(mySum));
console.log(Number.parseFloat(123.444));
console.log(Number.parseFloat("130px"));
console.log(Number.parseFloat("A123"));

console.log(123.4567.toFixed(2));
console.log(123.4444.toFixed(2));
console.log(mySum.toFixed(0));
console.log(Number(myString + ".00003").toFixed(2));
console.log(0.11155.toFixed(3));
console.log(0.11155.toFixed(2));
console.log(0.11855.toFixed(2));

console.log(myFloat.toString())
console.log(typeof myFloat.toString())
console.log(Number.parseFloat("123.123ABS"));
console.log(typeof Number.parseFloat("123.123ABS"));
console.log(Number.parseFloat("4.123AA").toFixed(2).toString())

console.log(Number.isNaN("KK"));
console.log(isNaN("KK"));

