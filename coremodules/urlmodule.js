//URL Module used to work with url

const url = require("url");
const newUrl = new URL("https://localhost:8080/path?query=hello");
console.log("Protocol ::", newUrl.protocol);
console.log("Host Name :: ", newUrl.hostname);
console.log("Host Name with Port :: ", newUrl.host);
console.log("Path :: ", newUrl.pathname);
console.log("Params Data Object :: ", newUrl.searchParams);
console.log("Params Data :: ", newUrl.searchParams.get("query"));

/*
    Working with URL 
    https://localhost:8080/path?query=hello;
    newUrl.protocol = https:
    newUrl.hostname = localhost
    newUrl.host = localhost:8080
    newUrl.pathname = /path
    newUrl.searchParams = URLSearchParams { 'query' => 'hello' }
    newUrl.searchParams.get("query") = hello
 */
