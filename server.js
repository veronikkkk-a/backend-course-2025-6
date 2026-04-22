const express = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");
const { program } = require("commander");

// ===================================
// Командний рядок
// ===================================

program
  .requiredOption("-h, --host <type>")
  .requiredOption("-p, --port <type>")
  .requiredOption("-c, --cache <type>");

program.parse(process.argv);
const options = program.opts();

// ===================================
// Створення папки uploads
// ===================================

if (!fs.existsSync(options.cache)) {
  fs.mkdirSync(options.cache);
}

// ===================================
// Express
// ===================================

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===================================
// Масив інвентаря
// ===================================

let inventory = [];
let currentId = 1;

// ===================================
// Multer
// ===================================

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, options.cache);
  },

  filename: function (req, file, cb) {
    cb(null, Date.now() + ".jpg");
  }
});

const upload = multer({ storage: storage });

// ===================================
// HTML сторінки
// ===================================

app.get("/RegisterForm.html", (req, res) => {
  res.sendFile(path.join(__dirname, "RegisterForm.html"));
});

app.get("/SearchForm.html", (req, res) => {
  res.sendFile(path.join(__dirname, "SearchForm.html"));
});

// ===================================
// POST /register
// ===================================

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

// ===================================
// GET /inventory
// ===================================

app.get("/inventory", (req, res) => {
  res.status(200).json(inventory);
});

// ===================================
// GET /inventory/:id
// ===================================

app.get("/inventory/:id", (req, res) => {
  const item = inventory.find(x => x.id == req.params.id);

  if (!item) {
    return res.status(404).send("Not Found");
  }

  res.json(item);
});

// ===================================
// PUT /inventory/:id
// ===================================

app.put("/inventory/:id", (req, res) => {
  const item = inventory.find(x => x.id == req.params.id);

  if (!item) {
    return res.status(404).send("Not Found");
  }

  if (req.body.name) item.name = req.body.name;
  if (req.body.description) item.description = req.body.description;

  res.json(item);
});

// ===================================
// DELETE /inventory/:id
// ===================================

app.delete("/inventory/:id", (req, res) => {
  const index = inventory.findIndex(x => x.id == req.params.id);

  if (index === -1) {
    return res.status(404).send("Not Found");
  }

  inventory.splice(index, 1);

  res.send("Deleted");
});

// ===================================
// GET PHOTO
// ===================================

app.get("/inventory/:id/photo", (req, res) => {
  const item = inventory.find(x => x.id == req.params.id);

  if (!item || !item.photo) {
    return res.status(404).send("Not Found");
  }

  res.sendFile(path.join(__dirname, options.cache, item.photo));
});

// ===================================
// PUT PHOTO
// ===================================

app.put("/inventory/:id/photo", upload.single("photo"), (req, res) => {
  const item = inventory.find(x => x.id == req.params.id);

  if (!item) {
    return res.status(404).send("Not Found");
  }

  item.photo = req.file.filename;

  res.send("Photo updated");
});

// ===================================
// SEARCH
// ===================================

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

// ===================================
// 405
// ===================================

app.use((req, res) => {
  res.status(405).send("Method Not Allowed");
});

// ===================================
// START
// ===================================

app.listen(options.port, options.host, () => {
  console.log(`Server started: http://${options.host}:${options.port}`);
});