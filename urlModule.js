// Import the built-in 'url' module
const url = require('url');

// Define a URL string
const website = 'https://www.example.com:8080/products/item?id=123&category=books#reviews';

// Parse the URL string into an object
const parsedUrl = new URL(website);

// Display different parts of the URL
console.log("Full URL:", parsedUrl.href);
console.log("Protocol:", parsedUrl.protocol);
console.log("Host:", parsedUrl.host);
console.log("Hostname:", parsedUrl.hostname);
console.log("Port:", parsedUrl.port);
console.log("Pathname:", parsedUrl.pathname);
console.log("Search Params:", parsedUrl.search);
console.log("Hash:", parsedUrl.hash);

// Access query parameters
console.log("\nQuery Parameters:");
console.log("ID:", parsedUrl.searchParams.get("id"));
console.log("Category:", parsedUrl.searchParams.get("category"));

// Add or modify query parameters
parsedUrl.searchParams.append("sort", "asc");
parsedUrl.searchParams.set("id", "999");

console.log("\nModified URL:");
console.log(parsedUrl.toString());
