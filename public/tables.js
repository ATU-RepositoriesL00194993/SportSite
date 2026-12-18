$(document).ready(function() {
  let tbody = $("tbody");
  let results = [];
  let year = 2016;
  let codes = {};
  let header = $("h1");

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

  $('input[name="year"]').on('change', function() {
    year = $(this).val();
    console.log(year);
    renderTable();
  });
  renderTable();

  function renderTable() {
    header.text(`${year} Table`);

    // get table for year
    $.getJSON(`http://localhost:3000/table/${year}`, function(data) {
      results = data;
      // get all codes
      $.getJSON(`http://localhost:3000/teamCodes/${year}`, function(data) {
        $.each(data, function(i, value) {
          codes[value.home] = value.homeCode.toLowerCase();
        });

        tbody.empty();

        // sort
        const sorted = [...results].sort(function (a,b) {
          return String(a["team"]).localeCompare(
            String(b["team"]),
          );
        });


        $.each(sorted, function(i, result) {
          // create row
          let row =  $("<tr>");

          row.append($("<td>").text(i+1));

          // link to team page
          const url = `team.html?team=${result.team}`;
          let code = codes[result.team]; 

          // TODO: team.html page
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

          row.append($("<td>").text(result.points));
          // add row to table
          tbody.append(row);
        });
      });
    });
  }

  // get table for year
//  $.getJSON(`http://localhost:3000/table/${year}`, function(data) {
//    results = data;
//    // get all codes
//    $.getJSON(`http://localhost:3000/teamCodes/${year}`, function(data) {
//      $.each(data, function(i, value) {
//        codes[value.home] = value.homeCode.toLowerCase();
//      });
//      renderTable();
//    });
//  });

});

