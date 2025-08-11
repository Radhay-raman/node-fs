// myFileSystem.js
const fs = require('fs');

module.exports = {
  createFile: (fileName, content) => {
    fs.writeFile(fileName, content, (err) => {
      if (err) throw err;
      console.log(`✅ File "${fileName}" created.`);
    });
  },

  readFile: (fileName) => {
    fs.readFile(fileName, 'utf8', (err, data) => {
      if (err) throw err;
      console.log(`📄 Content of "${fileName}":\n${data}`);
    });
  },

  appendToFile: (fileName, content) => {
    fs.appendFile(fileName, content, (err) => {
      if (err) throw err;
      console.log(`➕ Content appended to "${fileName}".`);
    });
  },

  deleteFile: (fileName) => {
    fs.unlink(fileName, (err) => {
      if (err) throw err;
      console.log(`🗑️ File "${fileName}" deleted.`);
    });
  }
};
