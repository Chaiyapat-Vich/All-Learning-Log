/* alert("Hello World!"); */

/* let myBool = confirm("OK === True\nCancel === False");
console.log(myBool); */

let name = prompt("Please Enter Your Name.");

/* console.log(name ? name : "Null"); */
/* console.log(typeof name);
console.log(name ?? "User didn't enter their name."); */

if(name) {
    console.log(name.length);
    console.log(name.trim().length);
    console.log(name.trim());
    console.log(name);

}else {
    console.log("Empty");
}