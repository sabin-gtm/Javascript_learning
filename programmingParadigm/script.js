//programming paradigm: imperative programming -> The way of programming.

let arr = [1, 2, 3, 4, 5];

for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}

//This also can be done as...

arr.map(element=>{console.log(element);})
//Cannot modify internal things, unknown internal calculations/terms.

// Procedual  - procedure //&& function based

let num = 3;
function checkNumber(num) {
    if (num > 0) {
        positive();
    } else if (num < 0) {
        negative();
    } else {
        console.log("Number is zero.");
    }
}

function positive() {
    console.log("Number is positive.");
}

function negative() {
    console.log("Number is negative.");
}

checkNumber(num);