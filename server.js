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