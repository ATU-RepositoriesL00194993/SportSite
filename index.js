let express = require("express");
let undr = require("underscore");
let bodyParser = require("body-parser");
let cors = require("cors");

let teams = require("./model/teams.js");
let resultData = require("./results.json");

let app = express();
app.use(cors());

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extend:false}));

app.get("/teams", function(req,res) {
    teams.getTeams(req,res);
});

app.get("/results", function(req,res) {
    res.send(resultData);
});

app.get("/results/:year?", function(req,res) {
    res.send(undr.where(resultData.results,{year: req.params.year}));
});

app.post("/teams/add", function(req,res) {
    let success = teams.addTeam(req.body);
    if (!success) res.send(400);
    res.send(201);
});

let myServer = app.listen(3000, function() {
    console.log("Server listening on port 3000");
});
