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

// ROUTES:
// Teams
app.get("/teams", function(req,res) {
    teams.getTeams(req,res);
});

app.post("/teams/add", function(req,res) {
    let success = teams.addTeam(req.body);
    if (!success) res.send(400);
    res.send(201);
});

// Results
app.get("/results", function(req,res) {
    res.send(resultData);
});

app.get("/results{/:id}", function(req,res) {
    res.send(undr.where(resultData.results,{id: req.params.id}));
});

app.get("/resultsByWeek{/:year}{/:week}", function(req,res) {
    res.send(undr.where(
        (resultData.results,{year: req.params.year}) &&
        (resultData.results,{week: req.params.week})
    ));
});

app.get("/resultsByTeam{/:team}{/:year}", function(req,res) {
    res.send(undr.where(
        (resultData.results,{team: req.params.team}) &&
        (resultData.results,{year: req.params.year})
    ));
});

// Other
app.get("/table{/:year}", function(req,res) {
    throw new Error("Not implemented: table by year");
});

app.get("/matchShotData{/:id}", function(req,res) {
    throw new Error("Not implemented: matchShotData");
});



// START SERVER
let myServer = app.listen(3000, function() {
    console.log("Server listening on port 3000");
});
