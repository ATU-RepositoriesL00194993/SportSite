var mysql = require("mysql2");

const dbName = "epl20162017";

var connection = mysql.createConnection({
  host    : "localhost",
  user    : "root",
  password: "",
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
    res.send("[]");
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
    res.send("[]");
  }

  const sql = "SELECT * FROM matches WHERE season = ? AND WEEK(date) = ?";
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
    res.send("[]");
  }

  const sql = "SELECT * FROM matches WHERE (home = ? OR away = ?) AND season = ?";
  const values = [team, team, year];

  connection.query(sql, values, function(err, rows, fields) {
    if (err) throw err;
    res.send(JSON.stringify(rows));
  });
}

// other
exports.getTable = function(req,res) {
  let year = req.params.year;

  if (!year) {
    res.send("[]");
  }

  const sql = `SELECT * FROM ${year}table`;

  connection.query(sql, function(err, rows, fields) {
    if (err) throw err;
    res.send(JSON.stringify(rows));
  });
}

exports.getXTable = function(req,res) {
  let year = req.params.year;

  if (!year) {
    res.send("[]");
  }

  const sql = `SELECT * FROM ${year}xtable`;

  connection.query(sql, function(err, rows, fields) {
    if (err) throw err;
    res.send(JSON.stringify(rows));
  });
}

exports.getMatchShotData = function(req,res) {
  let id = req.params.id;

  if (!id) {
    res.send("[]");
  }

  const sql = "SELECT * FROM shotdata WHERE match_id = ?";

  connection.query(sql, [id], function(err, rows, fields) {
    if (err) throw err;
    res.send(JSON.stringify(rows));
  });
}

exports.getTeamCodes = function(req,res) {
  let year = req.params.year;

  if (!year) {
    res.send("[]");
  }

  const sql = `SELECT m.home, m.homeCode from ${year}table as t join matches as m on t.team = m.home;`;

  connection.query(sql, function(err, rows, fields) {
      if (err) throw err;
      res.send(JSON.stringify(rows));
  });
}

// get login details
exports.getUser = function(req,res) {
  let email = req.params.email;

  if (!email) {
    return "[]";
  }

  const sql = `SELECT * from users WHERE email = ?;`
  const values = [email];

  connection.query(sql, values, function(err, rows, fields) {
    if (err) throw err;
    res.send(JSON.stringify(rows));
  });
}
