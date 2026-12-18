$(document).ready(function() {
  let tbody = $("tbody");
  let results = [];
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

  $('input[name="year"]').on('change', function() {
    year = $(this).val();
    console.log(year);
    renderTable();
  });
  renderTable();

  function renderTable() {
    header.text(`${year} Season Table`);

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
          let row = $("<tr>");

          row.append($("<td>").text(i + 1));

          // Team link
          let code = codes[result.team];
          const url = `team.html?team=${result.team}&year=${year}`;
          row.append(`<td><img src="../logos/${code}.png" class="team-logo"><a href="${url}">${result.team}</a></td> `);

          // Editable fields
          const editableFields = [
            "played", "wins", "draws", "loses",
            "goalsFor", "goalsAg", "points"
          ];

          // create same input field for each editable field
          editableFields.forEach(function(field) {
            let input = $("<input>", {
                type: "number",
                class: "form-control form-control-sm",
                value: result[field],
                min: 0,
                step: 1,
                "data-field": field
            });

            row.append($("<td>").append(input));
          });

          // button to update
          let updateBtn = $("<button>", {
            text: "Update",
            class: "btn btn-success btn-sm px-3"
          });

          row.append($("<td>").append(updateBtn));

          tbody.append(row);

          // Update handler
          updateBtn.click(function() {

            let updatedData = {
                team: result.team,
                year: year
            };

            let valid = true;

            row.find("[data-field]").each(function() {
              let field = $(this).data("field");
              let value = Number($(this).val());

              if (!Number.isInteger(value) || value < 0) {
                  valid = false;
                  $(this).addClass("is-invalid");
              } else {
                  $(this).removeClass("is-invalid");
                  updatedData[field] = value;
              }
          });

          if (!valid) return;

          // request express to update db
          $.ajax({
              url: "http://localhost:3000/updateTable",
              method: "PUT",
              contentType: "application/json",
              data: JSON.stringify(updatedData),

              success: function() {
              },

              error: function() {
              }
            });
          });
        });
      });
    });
  }
});

