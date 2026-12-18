$(document).ready(function() {
  const green = "#aac474";
  const red = "#c55555";

  let tbody = $("tbody");
  let results = [];
  let actualResults = [];
  let year = 2016;
  let codes = {};
  let header = $("h1").first();

  function generateYearSelect() {
    let select = $("#yearSelect");
    let options = [2016, 2017];

    let first = true;
    for (const o of options) {
      let input = `<input type="radio" name="year" id="${o}" value=${o}></input>`
      let label = `<label for=${o}>${o}</label>`
      select.append(input);
      select.append(label);

      if (first) {
          first = !first;
          $(`input[name=year][value=${o}]`).prop("checked", true);
      }
    }
    select.append($("<br>"));
  }
  generateYearSelect();

  // track year changes
  $('input[name="year"]').on('change', function() {
    year = $(this).val();
    renderTable();
  });
  renderTable();

  function renderTable() {
    header.text(`${year} Season XTable`);

    // for test on table data this may be used:
  //$.getJSON(`http://localhost:3000/table/${year}`, function(data) {
    $.getJSON(`http://localhost:3000/xtable/${year}`, function(data) {
      results = data;
      // get actual points
      $.getJSON(`http://localhost:3000/table/${year}`, function(data) {
        actualResults = data;
         
        // get all codes
        $.getJSON(`http://localhost:3000/teamCodes/${year}`, function(data) {

          $.each(data, function(i, value) {
            codes[value.home] = value.homeCode.toLowerCase();
          });

          tbody.empty();

          // bind actual points to xpoints in result
          let i = 0;
          for (const r of results) {
            results.actualPoints = actualResults[i].points;
            i += 1;
          }

          // sort by xpts and actualPoints
          const sorted = [...results].sort(function (a,b) {
            return a.actualPoints - b.actualPoints || a.points - b.points;
          });


          $.each(sorted, function(i, result) {
            // create row
            let row =  $("<tr>");

            row.append($("<td>").text(i+1));

            // link to team page
            const url = `team.html?team=${result.team}&year=${year}`;
            let code = codes[result.team]; 

            row.append(`
            <td>
              <img src="../logos/${code}.png" alt="team" class="team-logo">
              <a href="${url}">
              ${result.team}
              </a>
            </td>
            `);

            row.append($("<td>").text(result.played));
            row.append($("<td>").text(result.wins));
            row.append($("<td>").text(result.draws));
            row.append($("<td>").text(result.loses));
            row.append($("<td>").text(result.goalsFor));
            row.append($("<td>").text(result.goalsAg));
            // cals goals diff
            let goalsDiff = Number(result.goalsFor) - Number(result.goalsAg);
            // use diff as positive number
            if (goalsDiff < 0) { goalsDiff *= -1; }
            row.append($("<td>").text(goalsDiff));

            // actual points and diff
            let ptsDiff = Number(result.points) - Number(result.actualPoints);

            // if actual points less - use ▼
            // if actual points greated - use ▲
            let arrow = (ptsDiff < 0) ? "▼ " : "▲";
            row.append($("<td>").text(result.points));

            row.append($("<td>").text("|"));
            row.append($("<td>").text(result.actualPoints));
            let color = (ptsDiff < 0) ? red : green;
            let ptsDiffTD = $("<td>").text(ptsDiff);
            ptsDiffTD.css("color", color);
            row.append(ptsDiffTD);
            // add row to table
            tbody.append(row);
          });
        });
      });
    });
  }

});

