const myObj = {
    name : "KOKO"
};

console.log(myObj);
console.log(myObj.name);

const myObj2 = {
    name : "Chaiyapat",
    age : 20,
    alive : true,
    hobbies : ["playgame","coding","contest"],
    action : function() {
        return "Hello World";
    },

    beverage: {
        morning: "Coffee",
        afternoon: "Iced Tea"
    }
};

console.log(myObj2);
console.log(myObj2.name);
console.log(myObj2.age);
console.log(myObj2.hobbies);
console.log(myObj2.action);
console.log(myObj2.action());
console.log(myObj2.beverage.morning);

const vehicle = {
    wheels: 4,
    engine: function() {
        return "Vroooom!";
    }
}


const truck = Object.create(vehicle);
console.log(truck.wheels);
console.log(truck.engine());

truck.door = 2;
console.log(truck.door);
truck.door = 4;
console.log(truck.door);

truck.engine = function() {
    return "Hello";
};

console.log(truck.engine());


const band = {
    vocal : "A",
    guitar : "B",
    bass : "C",
    drums : "D"
}

band.keyboard = "X";
delete band.drums;
console.log(Object.keys(band));
console.log(Object.values(band));

for(let position in band) {
    console.log(`On ${position}, it'is ${band[position]}`);
}

const myArrayX = [1,2,3,4,5];

for (let i of myArrayX) {
    console.log(i);
}

function sings({vocal}) { return `${vocal} sings!`};
console.log(sings(band));

const myVar = band.guitar;
console.log(myVar);

const { guitar : myVar2 , bass : myVar3} = band;
console.log(myVar2, myVar3);

const { vocal,guitar,bass} = band;
console.log(vocal,guitar,bass);
