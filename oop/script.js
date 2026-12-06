let date = new Date();
console.log(date.toLocaleDateString(date));

let obj = {
  name: "John",
  age: 30,
  passion: "coding", //proprerty
  introduceMySelf: function () {
    //method (proprerty that is a function)
    console.log(
      `Hi, my name is ${this.name} and I am ${this.age} years old. My passion is ${this.passion}.`,
    );
  },
  //Do not use arrow function for methods because it will take window object which causes error.
};
console.log(obj);
obj.introduceMySelf();

//factory function

function Student(name, age, passion) {
  let obj2 = {
    name,
    age,
    passion,
    introduceMySelf: function () {
      console.log(
        `Hi, my name is ${this.name} and I am ${this.age} years old. My passion is ${this.passion}.`,
      );
    },
  };
  return obj2;
}

let result = Student("Sabin", 20, "Coding"); // now object is reusable
console.log(result);

let result2 = Student("Sabina", 20, "Cooking"); // now object is reusable
console.log(result2);

function student2(name, age, passion) {
  (this.name, this.age, this.passion);
  return this;
}

let result3 = new student2("mkl", 21, "asdfghjkl");
// new keyword is necessary which helps to allocate different memory otherwise it overwrites same location and result is inaccurate.
console.log(result3);

//class syntax(ES6)

class Student3 {
  constructor(name, age, passion) {
    this.name = name;
    this.age = age;
    this.passion = passion;
  }
  introduceMySelf(){
    console.log(this.name, this.age, this.passion);
  }
}

let s1 = new Student3("Suprimo", 45, "Flying");
s1.introduceMySelf();
console.log(s1);

console.log("<-------------------------Prototype.js------------------------->");