//single export
const sayHello = require("./greetings");
console.log(sayHello("Akash"));

//multiple export
const math = require("./math");
console.log(math.add(10, 20));
console.log(math.sub(10, 20));
console.log(math.mul(10, 20));
console.log(math.div(10, 20));
