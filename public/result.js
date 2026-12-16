$(document).ready(function() {
  // get param
  const params = new URLSearchParams(window.location.search);
  const id = params.get("match_id");
 
  let result = {}

  function renderPage() {
    $("#resultHeader").text(`${result.home} v ${result.away}`);
    insertRow();
  }

  function insertRow() {
    let tbody = $("#resultsDiv tbody");
    tbody.empty();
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
    const url = `./matchShotData.html?match_id=${result.match_id}`;
    row.append(`<td>(${result.hXgoals}) <a href="${url}">${goals}</a> (${result.aXgoals})</tr>`);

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

    // add row to table
    tbody.append(row);
  }

  // get result by id
  $.getJSON("http://localhost:3000/results/", function(data) {
    // get result by ID
    result = data.find(element => element.match_id === Number(id));

    if (!result) {
      $("#resultHeader").text("Match not found");
      return;
    }
    renderPage();
  });
 
});
