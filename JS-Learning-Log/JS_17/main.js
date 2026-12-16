const myObj = {
    name: "KOKO",
    hobby: ["Eat","Sleep","Code"],
    hello: function() {
        console.log("Hello");
    }
};

console.log(myObj);
console.log(myObj.name);
myObj.hello();
console.log(typeof myObj);

const sendJSON = JSON.stringify(myObj);
console.log(sendJSON);
console.log(typeof sendJSON);

const receiveJSON = JSON.parse(sendJSON);
console.log(receiveJSON);
console.log(receiveJSON.name);