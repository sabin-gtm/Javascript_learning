let date = new Date();
console.log(date.toLocaleDateString(date));

let obj = {
  name: "John",
  age: 30,
  passion: "coding", //proprerty
  introduceMySelf: function () {
    //method (proprerty that is a function)
    console.log(`Hi, my name is ${this.name} and I am ${this.age} years old. My passion is ${this.passion}.`);
  },
  //Do not use arrow function for methods because it will take window object which causes error.
};
console.log(obj);
obj.introduceMySelf();

 