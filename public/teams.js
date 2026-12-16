$(document).ready(function() {
  let tbody = $("#teamsDiv tbody")
  let teams = [];
  let direction = 1;
  // direction -> 1 = asc, -1 = desc

  function fillTeamsTable(data) {
    tbody.empty();

    const sorted = [...teams].sort(function (a,b) {
      return String(a["name"]).localeCompare(
        String(b["name"]),
      ) * direction;
    });

    $.each(sorted, function(i, team) {
      // create row
      let row =  $("<tr>")
      // add team code and image
      row.append(`
        <td>
          <img src="../logos/${team.code.toLowerCase()}.png" class="team-logo">
          ${team.code}
        </td>
      `);
      row.append($("<td>").text(team.name));
      // add row to table
      tbody.append(row);
    });
  }

  // click -> reverse sorting
  $("#teamsSort").on("click", function (){
    direction *= -1;
    fillTeamsTable();
  });

  // read responce onece and store in {teams} list
  $.getJSON("http://localhost:3000/teams/", function(data) {
    teams = data;
    fillTeamsTable();
  });
});


