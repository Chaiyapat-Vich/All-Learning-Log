



function sum() {
    return 2 + 2;
}

function sumByPara(A, B) {
    if (B === undefined) {
        return A + A;
    }
    return A + B;

}

function UserName(email) {
    return email.slice(0,email.indexOf("@"));
}


const getUserName = function(email) {
    return email.slice(0,email.indexOf("@"));
}

const getUser = (email) => {
    return email.slice(0,email.indexOf("@"));
}



console.log(sum());
console.log(sumByPara(4));
console.log(sumByPara(3,4));

console.log(UserName("ABC@gmail.com"));
console.log(getUserName("ABC@gmail.com"));
console.log(getUser("ABC@gmail.com"));