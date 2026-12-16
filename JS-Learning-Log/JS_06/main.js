/* 
let customerIsBanned = false;
let crackers = true;
let soup = "chicken noodle soup";
let reply;

if (soup) {
    reply = `Here's your order of ${soup}`;
}
if(customerIsBanned) {
    reply = "No soup for you";
}else if (soup && crackers) {
    reply = "Here's your order of " + soup + " & crackers.";
}else {
    reply = "Sorry, We're out of soup."
}

console.log(reply); */

let testScore = 89;
let grade;

if(testScore >= 90) {
    grade = 'A';
}else if(testScore >= 80) {
    grade = 'B';
}else if(testScore >= 70) {
    grade = 'C';
}else if(testScore >= 60) {
    grade = 'D';
}else {
    grade = 'F';
}

console.log(grade);