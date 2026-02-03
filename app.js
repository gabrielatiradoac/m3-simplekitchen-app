const express = require("express");
const path = require("path");
const routes = require("./routes"); // loads routes/index.js

const app = express();

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

app.use("/", routes);

console.log("✅ app.js running from:", __dirname);
console.log("✅ process.cwd():", process.cwd());

module.exports = app;
