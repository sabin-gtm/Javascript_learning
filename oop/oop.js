class Car {
  constructor(name, color, mileage) {
    this.name = name;
    this.color = color;
    this.mileage = mileage;
  }

  start() {
    console.log(`${this.name} is starting.....`);
  }

  stop() {
    console.log(`${this.name} is stoping.....`);
  }
}

let c1 = new Car("BMW", "Dark Blue", 20);
let c2 = new Car("Toyota", "Silver Blue", 30);
let c3 = new Car("Buggati", "Brown", 10);

c1.start();

class Car2 {
  #fuel = 100;

  #burnFuel() {
    this.#fuel -= 1;
  }

  start() {
    this.#burnFuel();
    console.log("Car is starting......");
  }
}

let buggati = new Car2();
console.log(buggati);

class BankAccount {
  #balance = 100;
  constructor(holderName, balance = 100) {
    this.holderName = holderName;
    this.#balance = balance;
  }
  deposit(balance) {
    this.#balance += balance;
  }
}

let sabinACC = new BankAccount("Sabin Gautam", 5000);
console.log(sabinACC);
sabinACC.deposit(500);
console.log(sabinACC);

class Car3 {
  constructor(name, color, mileage) {
    this.name = name;
    this.color = color;
    this.mileage = mileage;
  }

  start() {
    console.log(`${this.name} is starting.....`);
  }

  stop() {
    console.log(`${this.name} is stoping.....`);
  }
}

class ElectricCar extends Car3 {
  constructor(name, color, mileage, battery) {
    super(name, color, mileage);

    this.battery = battery;
  }
  charging() {
    console.log("Car is this.charging.....");
  }
}

let tesla = new ElectricCar("tesla", "black", 67, "CF-67");
console.log(tesla);
tesla.charging();
tesla.start();

class MediaPlayer{
    play (){
        console.log('play media.');
    }
}

class Music extends MediaPlayer {
    play(){
        console.log('play music'); //rewrites play() from parent. 
    }
}

let o1 = new music();
o1.play();