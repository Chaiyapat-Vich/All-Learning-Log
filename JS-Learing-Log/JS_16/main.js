class pizza {
    constructor(pizzaType) {
        this.type = pizzaType;
        this.size = "medium";
        this.crust = "original";
    }

    bake() {
        console.log(`Baking a ${this.size} ${this.crust} ${this.type} crust pizza.`)
    }
}

const myPizza = new pizza("Chese");
myPizza.bake();

class pizza2 {
    constructor(pizzaType, pizzaSize) {
        this.type = pizzaType;
        this.size = pizzaSize;
        this.crust = "original";
        this.toppings = [];
    }

    bake2() {
        console.log(`Baking a ${this.size} ${this.crust} ${this.type} pizza.`)
    };

    get pizzaCrust() {
        return this.crust;
    }

    set pizzaCrust(pizzaCrust) {
        this.crust = pizzaCrust; 
    }

    getCrust() {
        return this.crust;
    }

    setCrust(pizzaCrust) {
        this.crust = pizzaCrust; 
    }

    getTopping() {
        return this.toppings;
    }

    pushTopping(topping) {
        this.toppings.push(topping);
    }
}

const myPizza2 = new pizza2("Chese", "Small");
myPizza2.bake2();
console.log(myPizza2.type);

myPizza2.type = "Extra chese"; //ไม่แนะนำ
console.log(myPizza2.type);  //ไม่แนะนำ

console.log(myPizza2.pizzaCrust);

myPizza2.pizzaCrust = "thin";
console.log(myPizza2.pizzaCrust);

console.log(myPizza2.getCrust());

myPizza2.setCrust("ABC");
console.log(myPizza2.getCrust());

myPizza2.pushTopping("chese");
console.log(myPizza2.getTopping());

class pizzaParent {
    constructor(pizzaSize) {
        this.size = pizzaSize;
        this.x = "XXX";
        this.crust = "OG";
    }

    getCrust() {
        return this.crust;
    }

    setCrust(crust) {
        this.crust = crust;
    }
}

class Sp_Pizza extends pizzaParent {
    constructor(pizzaSize) {
        super(pizzaSize);
        this.type = "The Works";
    }

    slice() {
        console.log(`Our ${this.type} ${this.size} pizza has 8 slices.`);
    }
}

const mySP = new Sp_Pizza("Medium");
mySP.slice();
console.log(mySP.getCrust());
console.log(mySP.x);

function pizzaFactory(pizzaSize) {
    const crust = "OG";
    const size = pizzaSize;

    return {
        bake : () => {
            console.log(`Baking a ${size} ${crust} crust pizza.`);
        }
    };
}

const myPizzaF = pizzaFactory("Small");
myPizzaF.bake();

class PizzaPrivate {
    crust = "OG";
    #sauce = "tomato";
    #size;
    constructor(pizzaSize) {
        this.#size = pizzaSize;
    }

    getCrust() {
        return this.crust;
    }

    setCrust(pizzaCrust) {
        this.crust = pizzaCrust;
    }

    hereYouGo() {
        console.log(
            `Here's your ${this.crust} ${this.#sauce} sauce ${this.#size} pizza.`
        );
    }

    changeSize(newsize) {
        this.#size = newsize;
    }
}

const myPP = new PizzaPrivate("large");
myPP.hereYouGo();