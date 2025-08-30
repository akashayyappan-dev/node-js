//Path Module used working with directry and file

const path = require("path");

const directry = "user/local";
const fileName = "example.txt";

const fullPath = path.join(directry, fileName);

console.log(fullPath);

/* 
    here one example of the path module using join method
    join() method used join the given path
        input we given user/local,example.txt
        output user\local\example.txt
*/
