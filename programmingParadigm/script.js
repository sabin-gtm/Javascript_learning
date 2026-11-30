//programming paradigm: imperative programming -> The way of programming.

let arr = [1, 2, 3, 4, 5];

for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}

//This also can be done as...

arr.map((element) => {
  console.log(element);
});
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

//Structured - sequence(condition), iterate etc

function checkNum(num) {
  if (num === 0) {
    console.log("Nuber is zero.");
  } else if (num > 0) {
    console.log("The number is positive.");
  } else {
    console.log("The number is negative.");
  }
}

checkNum (101);

//functional programming 

function sum(a,b) {
    return a+b;
}

console.log(sum(3,6));

//functional programming focuses on not changing the old existing things, Immutable.

let arr1 =[3,5,7,9,10];

function doubleTheElements(arr) {
    let result = arr.map((elem)=>{
        return elem * 2;
    })
    return result;
}

console.log(doubleTheElements(arr));
console.log(arr);

// Object Oriented Programming 

class Car{
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    start(){
        console.log("Starting The Car.....");
    }
    stop(){
        console.log("Stoping The Car.....");
    }
}

let buggati = new Car('buggati', 15);
console.log(buggati);

buggati.start();
buggati.stop();

//Event driven programming are as event handling stuffs above folders, which happens when an event happens.

//Asynchronous programming

setTimeout(() => {
    console.log("Task 1");
}, 5000);

setTimeout(() => {
    console.log("Task 2");
}, 3000);

setTimeout(() => {
    console.log("Task 3");
}, 4000);

