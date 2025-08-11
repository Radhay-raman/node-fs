// app.js
const fsModule = require('./myFileSystem');

// Create a file
fsModule.createFile('example.txt', 'Hello, Node.js!\n');

// Read the file
setTimeout(() => {
  fsModule.readFile('example.txt');
}, 1000);

// Append content to the file
setTimeout(() => {
  fsModule.appendToFile('example.txt', 'Appending some more text.\n');
}, 2000);

// Delete the file
setTimeout(() => {
  fsModule.deleteFile('example.txt');
}, 3000);
