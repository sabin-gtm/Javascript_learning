//Imperative programming

let arr = [1, 2, 3, 4, 5];
let double = [];

for (let i = 0; i < arr.length; i++) {
  double.push(arr[i] * 2);
  console.log(arr[i]);
}
console.log(double);

//Declaratiave programming
let arr2 = [1, 2, 3, 4, 5];

let double2 = arr2.map((elem) => elem * 2);
console.log(double2);

//PURE FUNCTIONAL PROGRAMMING

function sum(a, b) {
  return a + b;
}
let result = sum(2, 3);
console.log(result);

//showing string immutability

let str = "Hello World";

str[0] = "h";

let newStr = str[0];
console.log(newStr);
console.log(str);

//arr and object are mutable

let obj = {
  name: "Sabin Gautam",
};
function changeName(name) {
  obj.name = name;
  return obj;
}
console.log(obj);
changeName("Muskan Gautam");
console.log(obj);

let list = ["cat", "dog", "rat"];

function addToList(item) {
  list.push(item);
  return list;
}

addToList("bat");
console.log(list);

//Avoid share state

let total = 0;

function addToTotal(value) {
  total += value;
  return total;
}

console.log(addToTotal(5));
console.log(addToTotal(10));

//.replaceAll(" ","") for removing all spaces in a string

//LOOSE COUPLING

//Tightely coupled example:

function getUser() {
  return fetch("https://jsonplaceholder.typicode.com/users/1").then(
    (response) => response.json(),
  );
}

//Loose coupling example:
function getUserData(api) {
  return fetch(api).then((response) => response.json()); //possible too loose more
}

//first class, callback and higher order function

function greet() {
  return "Hello !";
}

function greet2() {
  return "Namaste !";
}

function greetWithName(fn, name) {
  return fn() + " " + name;
}

let result2 = greetWithName(greet2, "Sabin Gautam");
console.log(result2);

// Question 2

let users = [
  { name: "Sabin", age: 25 },
  { name: "Muskan", age: 22 },
  { name: "Ramesh", age: 30 },
];

users.map((obj) => {
  html = `
  <div>
  <p>
  {obj.name}
  </p>
    <p>
  {obj.age}
  </p>
  </div>
  `;
});

//Q.n.3

let arr3 = [1, 2, 3, 4, 5];

let result3 = arr3.reduce((acc, curr)=>{
  return acc + curr;
},0) // Initialized with 0 to avoid undefined error
console.log(result3);

