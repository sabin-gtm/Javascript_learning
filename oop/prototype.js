function Student(name, age) {
    this.name = name;
    this.age = age;
}

Student.prototype.introduceMyself = function () {
        console.log(`my name is ${this.name}. I am ${this.age} yrs old.`);
    }

let s2 = new Student("MKL", 21);
console.log(s2);
let s3 = new Student("MKLa", 20);
console.log(s3);
s2.introduceMyself();
s3.introduceMyself();

