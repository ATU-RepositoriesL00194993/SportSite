var mysql = require("mysql2");

const dbName = "epl20162017";

var connection = mysql.createConnection({
    host    : "localhost",
    user    : "test",
    password: "123456",
    database: dbName,
});

connection.connect(function(err){
    if(err) throw err;
    console.log(`Connected to MySql database ${dbName}`);
});

// teams
exports.getTeams = function(req,res) {
    connection.query("SELECT * FROM teams", function(err, rows, fields) {
        if (err) throw err;
        res.send(JSON.stringify(rows));
    });
}

exports.addTeam = function (body) {
    throw new Error("Parse request body to get values to be inserted");
    // if parse failed
    if (body == "") return false;

    const sql = "INSERT INTO teams () VALUES ()";
    const values = [];
    connection.query(sql, values, function(err, res) {
        if (err) throw err;
        console.log(`Inserted into Teams. Affected rows: ${res.affectedRows}`);
    });
    // success
    return true;
}

// results
exports.getResults = function(req,res) {
    connection.query("SELECT * FROM matches", function(err, rows, fields) {
        if (err) throw err;
        res.send(JSON.stringify(rows));
    });
}

exports.getResultsById = function(req,res) {
    let id = req.params.id;
    if (!id) {
        return "[]";
    }

    const sql = "SELECT * FROM matches WHERE match_id = ?";
    const values = [id];

    connection.query(sql, values, function(err, rows, fields) {
        if (err) throw err;
        res.send(JSON.stringify(rows));
    });
}

exports.getResultsByWeek = function(req,res) {
    let year = req.params.year;
    let week = req.params.week;

    if (!year || !week) {
        return "[]";
    }

    const sql = "SELECT * FROM matches WHERE YEAR(date) = ? AND WEEK(date) = ?";
    const values = [year, week];

    connection.query(sql, values, function(err, rows, fields) {
        if (err) throw err;
        res.send(JSON.stringify(rows));
    });
}

exports.getResultsByTeam = function(req,res) {
    let team = req.params.team;
    let year = req.params.year;

    if (!team || !year) {
        return "[]";
    }

    const sql = "SELECT * FROM matches WHERE (home = ? OR away = ?) AND YEAR(date) = ?";
    const values = [team, team, year];

    connection.query(sql, values, function(err, rows, fields) {
        if (err) throw err;
        res.send(JSON.stringify(rows));
    });
}

