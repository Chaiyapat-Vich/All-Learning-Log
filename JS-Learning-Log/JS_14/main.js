const myArray = [];
myArray[0] = "Dave";
myArray[1] = 1001;
myArray[2] = false;


console.log(myArray);
console.log(myArray[1]);
console.log(myArray.length)

myArray.push("school");
console.log(myArray);

const lastPop = myArray.pop();
console.log(myArray);
console.log(lastPop);

myArray.unshift(42);
console.log(myArray);

myArray.shift();
console.log(myArray);

delete myArray[1];
console.log(myArray);
console.log(myArray[1]);

myArray.splice(1,1);
console.log(myArray);

const myArray2 = ["A","B","C","D","E","F","G"];
console.log(myArray2);

console.log(myArray2.slice(1,5));
console.log(myArray2.reverse());

console.log(myArray2.join());
console.log(myArray2.join(" "));
console.log(myArray2.join("-|-"));

console.log("X,Y,Z".split(","));
console.log(myArray2.join("-|-").split("|"));

const Array1 = ["A","B","C"];
const Array2 = ["D","E","F"];

const newArray1 = [Array1,Array2];
console.log(newArray1);
console.log(newArray1[0]);
console.log(newArray1[0][0]);
console.log(newArray1[0][1]);

const newArray2 = [...Array1,...Array2];
console.log(newArray2);

alert(newArray2)