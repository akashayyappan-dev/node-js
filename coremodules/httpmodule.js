//http -> used for the handling the request and response
const http = require("http");

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain");
  res.end("Hello Js I am Back");
});

/**
    http module has one method createServer() that used to create one server instance
    
    this method require one callback(req,res)
        req-> req from the client
        res-> res sended by the server
            res.statusCode -> response status (success,failure)
                                               ( 200   , 400)
            res.setHeader(); it set the data about the response data
                like the res data is text or json like that
            res.end(message) -> end of the response
 */

server.listen(3030, () => {
  console.log("Server Started in the http://localhost:3030");
});
/*
    server object or instance have listen() method to start the server
    it require two paramter 
        1.port number
        2.callback()
 */
