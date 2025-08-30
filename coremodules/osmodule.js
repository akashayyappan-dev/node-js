const os = require("os");

console.log("Platform :: " + os.platform());
console.log("CPU Archtecture :: " + os.arch());
console.log("Total Memory :: " + os.totalmem());
console.log("Free Memory ::" + os.freemem());

/*
    Example of the Usage of OS Module 
        NOTE :: totalmem() and freemem() return data in the bytes format
 */
