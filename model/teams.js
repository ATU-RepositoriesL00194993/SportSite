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
