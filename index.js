let express = require("express");
let undr = require("underscore");
let bodyParser = require("body-parser");
let cors = require("cors");

let db = require("./model/db.js");

let app = express();
app.use(cors());

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extend:false}));

// ROUTES:
// Teams
app.get("/teams", function(req,res) {
  db.getTeams(req,res);
});

app.post("/teams/add", function(req,res) {
  let success = teams.addTeam(req.body);
  if (!success) res.send(400);
  res.send(201);
});

// Results
app.get("/results", function(req,res) {
  db.getResults(req,res);
});

app.get("/results{/:id}", function(req,res) {
  db.getResultsById(req,res);
});

app.get("/resultsByWeek{/:year}{/:week}", function(req,res) {
  db.getResultsByWeek(req,res);
});

app.get("/resultsByTeam{/:team}{/:year}", function(req,res) {
  db.getResultsByTeam(req,res);
});

// Other
app.get("/table{/:year}", function(req,res) {
  db.getTable(req,res);
});

app.get("/xtable{/:year}", function(req,res) {
  db.getXTable(req,res);
});

app.get("/matchShotData{/:id}", function(req,res) {
  db.getMatchShotData(req,res);
});

app.get("/teamCodes{/:year}", function(req,res) {
  db.getTeamCodes(req,res);
});

app.get("/users{/:email}", function(req,res) {
  db.getUser(req,res);
});

// UPDATE table
app.put("/updateTable", db.updateTable);

// START SERVER
let myServer = app.listen(3000, function() {
  console.log("Server listening on port 3000");
});

