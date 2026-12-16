const fs = require('fs');

// Create a file
fs.writeFileSync('student.txt', 'Hello Aparna!');

console.log("File created successfully!");
// Read file
const data = fs.readFileSync('student.txt', 'utf8');

console.log("File Content:");
console.log(data);
// UPDATE
fs.appendFileSync('student.txt', '\nWelcome to FSD Lab!');

console.log("File updated successfully!");
const updatedData = fs.readFileSync('student.txt', 'utf8');

console.log("Updated Content:");
console.log(updatedData);
// DELETE
fs.unlinkSync('student.txt');

console.log("File deleted successfully!");