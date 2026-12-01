//Imperative programming

arr = [1, 2, 3, 4, 5];
let double = [];

for (let i = 0; i < arr.length; i++) {
  double.push(arr[i] * 2);
  console.log(arr[i]);
}
console.log(double);

//Declaratiave programming
let arr2 = [1, 2, 3, 4, 5];

let double2 = arr2.map(elem=>elem*2)
console.log(double2);

//PURE FUNCTIONAL PROGRAMMING

function sum(a, b) {
    return a + b;
}
let result = sum(2, 3);
console.log(result);