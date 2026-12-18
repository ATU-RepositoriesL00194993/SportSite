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
    "blank": "⚪",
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

      // generate last 6 results BEGIN
      let last6Results = "";
      // using size because .length is broken due to different emojis length
      let size = 0;

      // get second team
      let secondTeam = "";
      if (result.home != team) {
        secondTeam = result.home;
      } else {
        secondTeam = result.away;
      }

      // find all uniq teams that faced main team and add to last results
      for (const r of sorted) {
        if (size >= 7) {
          break;
        }
        // add | after first
        if (size == 1) {
          last6Results += "|";
          size += 1;
        }

        let res = "";
        if (r.home == secondTeam) {
          if (r.hgoals > r.agoals) {
            res = resultEmoji["win"]; 
          } else if (r.hgoals < r.agoals) {
            res = resultEmoji["loss"]; 
          } else {
            res = resultEmoji["draw"]; 
          }
        } else if (r.away == secondTeam) {
          if (r.hgoals > r.agoals) {
            res = resultEmoji["loss"]; 
          } else if (r.hgoals < r.agoals) {
            res = resultEmoji["win"]; 
          } else {
            res = resultEmoji["draw"]; 
          }
        }
        if (res != "") {
          last6Results += res;
          size += 1;
        }
      }
      // if there are < 6 results -> fill with blank emojis
      while (size < 7) {
        last6Results += resultEmoji["blank"];
        size += 1;
      }
      row.append($("<td>").text(last6Results));
      // generate last 6 result END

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

