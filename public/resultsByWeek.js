$(document).ready(function() {

  console.log("Note: in database there are no matches for 2016 weeks 22-31");
  console.log("and 2017 weeks 20-31");
  let tbody = $("tbody");
  let header = $("h1");

  let minWeek = 1;
  let maxWeek = 52;
  let weekSpan = $("#weekSpan");
  let year = 2016;
  let week = 1;

  let results = [];
  generateYearSelect();
  updateLables();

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

  function updateLables() {
    header.empty();
    header.text(`${year} Week ${week}`);
    weekSpan.text(`Week ${week}`);
  }

  // input events

  $("#weekUp").on("click", function() {
    // loop around week range:
    week += 1;
    if (week > maxWeek) {
      week = minWeek;
    }

    renderPage();
  });

  $("#weekDown").on("click", function() {
    // loop around week range:
    week -= 1
    if (week < minWeek) {
      week = maxWeek;
    }

    renderPage();
  });

  $('input[name="year"]').on('change', function() {
    year = $(this).val();
    renderPage();
  });

  function renderPage() {
    updateLables();
    fillTeamsTable();
  }

  function fillTeamsTable() {
    $.getJSON(`http://localhost:3000/resultsByWeek/${year}/${week}`, function(data) {
      results = data;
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

        // add row to table
        tbody.append(row);
      });
    });
  }
  renderPage();
});

