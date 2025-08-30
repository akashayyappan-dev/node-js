function sayHello(name) {
  return `Hello ,${name}`;
}

module.exports = sayHello;

/*
    in the greetings.js file we export this sayHello()
    when require this file anywhere (require("./greeting.js"))-> it get the get the exported method or property in the file
*/
