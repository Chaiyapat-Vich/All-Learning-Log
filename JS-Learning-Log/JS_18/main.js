/* "use strict";
let variable = "Dave";
console.log(variable);

Object.create(); */

"use strict";
const makeError = () => {
    try {
        const name = "Dave";
        name = "Joe";
    }catch(err) {
        console.warn(err);
        console.warn(err.name);
        console.warn(err.message);
        console.warn(err.stack);
    }
};

makeError();

