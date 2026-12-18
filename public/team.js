$(document).ready(function() {
  let tbody = $("tbody");
  let results = [];

  // get team and season from url
  const params = new URLSearchParams(window.location.search);
  const team = params.get("team");
  const year = params.get("year");

  const resultEmoji = {
    "win"  : "🔴",
    "loss" : "🟢",
    "draw" : "⚫",
    "empty": "⚪",
  }


  function renderTable() {
    tbody.empty();

    // sort
    const sorted = [...results].sort(function (a,b) {
      const dateSort = String(a.date).localeCompare(String(b.date))

      if (dateSort !== 0) {
        return dateSort;
      }

      return String(a["home"]).localeCompare(
        String(b["home"]),
      );
    });


    $.each(sorted, function(i, result) {
      // create row
      let row =  $("<tr>");

      // format Date
      let date = new Date(result.date);
      const formatted = date.getFullYear() + "-" + 
        String(date.getMonth() + 1).padStart(2, "0") + "-" +
        String(date.getDate()).padStart(2, "0");
      row.append($("<td>").text(formatted));

      // calc winner
      let homeWon= result.hgoals > result.agoals;
      // home
      // highligh name if won
      let homeName = homeWon ? `<b>${result.home}</b>` : result.home
      row.append(`
        <td>
          <img src="../logos/${result.homeCode.toLowerCase()}.png" class="team-logo">
          ${homeName}
        </td>
      `);

      let goals = `${result.hgoals}-${result.agoals}`
      // create hyprlink
      const url = `./result.html?match_id=${result.match_id}`;
      row.append(`<td><a href="${url}">${goals}</a></tr>`);

      // away
      // highligh name if won
      let awayName = !homeWon ? `<b>${result.away}</b>` : result.away
      row.append(`
        <td>
          <img src="../logos/${result.awayCode.toLowerCase()}.png" class="team-logo">
          ${awayName}
        </td>
      `);
      row.append($("<td>").text(result.season));

      // generate last 6 results
      let last6Results = "";

      // add row to table
      tbody.append(row);
    });
  }

  // read responce onece and store in {teams} list
  $.getJSON(`http://localhost:3000/resultsByTeam/${team}/${year}/`, function(data) {
    results = data;
    renderTable();
  });
});

