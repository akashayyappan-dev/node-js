const fs = require("fs");
//ReadFile
fs.readFile("example.txt", "utf-8", (err, data) => {
  if (err) {
    console.log("Err :", err);
  } else {
    console.log("Data :", data);
  }
});
/*
  .readFile required three parameters
    1."filepath"
    2.chartset
    3.callback(err,data)
      err=> err message while reading data
      data=> data contains actual data of file (if reading is Sucessfull)
    example Error if there is no file we got this error
      Err : [Error: ENOENT: no such file or directory, open           'C:\Users\Akash\Documents\nodejs\example.txt'] {
        errno: -4058,
      code: 'ENOENT',
       syscall: 'open',
      path: 'C:\\Users\\Akash\\Documents\\nodejs\\example.txt'
    }
 */
//Write File
let content = "Hello Js I am Back";
fs.writeFile("output.txt", content, (err) => {
  if (err) {
    console.log("Err :", err);
    return;
  }
  console.log("File Written Sucessfully");
});
/*
  writeFile Method Used for write contents in a file
  it require 3 parameter 
    1.filepath
    2.content
    3.callback(err) if there is any error while writing that err is take that error
 */
