// ===============================
// ЧАСТИНА 1
// запуск сервера + commander
// вставити у server.js
// ===============================

const express = require("express");
const fs = require("fs");
const { program } = require("commander");

program
  .requiredOption("-h, --host <type>")
  .requiredOption("-p, --port <type>")
  .requiredOption("-c, --cache <type>");

program.parse(process.argv);
const options = program.opts();

if (!fs.existsSync(options.cache)) {
  fs.mkdirSync(options.cache);
}

const app = express();

app.listen(options.port, options.host, () => {
  console.log(`Server started: http://${options.host}:${options.port}`);
});
app.post("/register", upload.single("photo"), (req, res) => {
    const { inventory_name, description } = req.body;
  
    if (!inventory_name) {
      return res.status(400).send("Bad Request");
    }
  
    const item = {
      id: currentId++,
      name: inventory_name,
      description: description || "",
      photo: req.file ? req.file.filename : null
    };
  
    inventory.push(item);
  
    res.status(201).json(item);
  });