$(document).ready(function() {
  // get param
  const params = new URLSearchParams(window.location.search);
  const id = params.get("match_id");
 
  let shots = []
  const blue = "#457cab";
  const red = "#ee4140";

  function renderPage() {
    $("#resultHeader").html(`
    <span style="color: ${blue}">${shots[0].home}</span>
    v
    <span style="color: ${red}">${shots[0].away}</span>
    Shot Data
`);
    renderTable();
  }

  function renderTable() {
    let tbody = $("tbody");
    tbody.empty();
    let hSummary = 0;
    let aSummary = 0;

    $.each(shots, function(i, shot) {

      // create row
      let row =  $("<tr>");

      // get team that scored
      let homeWin = shot["side"] === "h";
      let team = homeWin ? shot.home : shot.away;
      row.append($("<td>").text(`${i+1}. ${team}`));

      // select colume depending on which team scored
      let color = "";
      if (homeWin) {
        row.append($("<td>").text(shot.xg));
        row.append($("<td>"));

        // choose color
        color = blue;

        // calc summary
        hSummary += Number(shot.xg);
      } else {
        row.append($("<td>"));
        row.append($("<td>").text(shot.xg));

        // choose color
        color = red;

        // calc summary
        aSummary += Number(shot.xg);
      }


      // draw bar 
      const container = $("<div>").css({
        width: "100%",
        height: "40px",
        backgroundColor: "#ddd",
      });

      const bar = $("<div>").css({
        width: `${Number(shot.xg) * 100}%`,
        height: "40px",
        backgroundColor: color, 
       });
      container.append(bar);
      row.append($("<td>").css({
        display: "flex",
        alignItems: "center",
        gap: "8px",
      }).append(container)
        .append($("<span>").text(shot.xg)));

      // add row to table
      tbody.append(row);
    });

    let row =  $("<tr>");
    row.append($("<td>"));
    row.append($("<td>").text(hSummary.toFixed(2)));
    row.append($("<td>").text(aSummary.toFixed(2)));
    row.append($("<td>"));
    tbody.append(row);
  }

  $.getJSON(`http://localhost:3000/matchShotData/${id}`, function(data) {
    // sort by shotnumber
    shots = [...data].sort(function (a,b) {
      return Number(a["shotnumber"]) - Number(b["shotnumber"]);
    });

    renderPage();
  });
 
});
