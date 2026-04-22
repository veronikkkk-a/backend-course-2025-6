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
  app.get("/inventory", (req, res) => {
    res.status(200).json(inventory);
  });
  app.get("/inventory/:id", (req, res) => {
    const item = inventory.find(x => x.id == req.params.id);
  
    if (!item) {
      return res.status(404).send("Not Found");
    }
  
    res.json(item);
  });
  app.put("/inventory/:id", (req, res) => {
    const item = inventory.find(x => x.id == req.params.id);
  
    if (!item) {
      return res.status(404).send("Not Found");
    }
  
    if (req.body.name) item.name = req.body.name;
    if (req.body.description) item.description = req.body.description;
  
    res.json(item);
  });
  app.delete("/inventory/:id", (req, res) => {
    const index = inventory.findIndex(x => x.id == req.params.id);
  
    if (index === -1) {
      return res.status(404).send("Not Found");
    }
  
    inventory.splice(index, 1);
  
    res.send("Deleted");
  });
  
app.get("/inventory/:id/photo", (req, res) => {
    const item = inventory.find(x => x.id == req.params.id);
  
    if (!item || !item.photo) {
      return res.status(404).send("Not Found");
    }
  
    res.sendFile(path.join(__dirname, options.cache, item.photo));
  });
  app.put("/inventory/:id/photo", upload.single("photo"), (req, res) => {
    const item = inventory.find(x => x.id == req.params.id);
  
    if (!item) {
      return res.status(404).send("Not Found");
    }
  
    item.photo = req.file.filename;
  
    res.send("Photo updated");
  });
  app.post("/search", (req, res) => {
    const item = inventory.find(x => x.id == req.body.id);
  
    if (!item) {
      return res.status(404).send("Not Found");
    }
  
    let result = { ...item };
  
    if (req.body.has_photo) {
      result.photo_link =
        `http://${options.host}:${options.port}/inventory/${item.id}/photo`;
    }
  
    res.json(result);
  });