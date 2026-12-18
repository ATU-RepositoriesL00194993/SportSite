$(document).ready(function() {

  $("#loginForm").submit(function(event) {
    event.preventDefault();

    let email = $("#email").val();
    let password = $("#password").val();

    $.getJSON(`http://localhost:3000/users/${email}`, function(data) {
      let userDetails = data[0];

      if (userDetails.password == password) {
        // redirect to admin page
        window.location.href = "adminTable.html";
      } else {
        $("#errorField").text("Invalid login credentials. Try again");
      }

    }).fail(function() {
        $("#errorField").text("Invalid login credentials. Try again");
    });

  });

});
