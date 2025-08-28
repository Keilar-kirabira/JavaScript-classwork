class Car {
  constructor(make, model, year) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  startEngine() {
    this.#checkEngine();  // internally call the private method
    console.log(`${this.make} ${this.model} engine started.`);
  }

  drive() {
    console.log(`${this.make} ${this.model} is driving.`);
  }

  // Private method, not accessible outside the class
  #checkEngine() {
    console.log('Checking engine status...');
  }
}

const myCar = new Car('Tata', 'Punch', 2024);
myCar.startEngine();  //  Checking engine status... Tata Punch engine started.
myCar.drive();        //  Tata Punch is driving.
