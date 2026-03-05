// const express = require("express");
// //create our express app
// const app = express();

// // define a root route
// app.get("/", function(req, res) {
//   res.send("<h1>Hello World!</h1>");
// });

// // Tell the app to listen on port 3000
// // for HTTP requests from clients
// app.listen(3000, function() {
//   console.log("Listening on port 3000");
// });
//=======================================

// // Require modules
// const express = require("express");

// // Create the Express app
// const app = express();

// // Configure the app (app.set)

// // Mount middleware (app.use)

// // Mount routes

// // define a root route
// app.get("/", function(req, res) {
//   res.send("<h1>Hello Express!!</h1>");
// });

// // Tell the app to listen on port 3000
// app.listen(3000, function() {
//   console.log("Listening on port 3000");
// });

// // Configure the app (app.set)

const express = require("express");
const path = require("path");

const app = express();

//require the fake todo
const todoDb = require("./data/todo-db");
const stp = require("./data/stp");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/home", function(req, res) {
  res.render("home");
});

app.get("/todos", function(req, res) {
  res.render("todos/index", {
    todos: todoDb.getAll()
  });
});
app.get("/students", function(req, res) {
  res.render("students/index2", {
    students: stp.getAll()
  });
});

app.listen(3000, function() {
  console.log("listen on port 3000");
});
