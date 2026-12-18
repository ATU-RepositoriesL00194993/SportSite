$(document).ready(function() {
  let email = "";
  let password = "";
  let userDetails = "";

  function tryLogin() {
    if (userDetails.password == password) {
      // redirect to href="adminTable.html"
    } else {
      $("#errorField").text("Invalid login credentials. Try again");
    }
  }

  $.getJSON(`http://localhost:3000/getUser/${email}`, function(data) {
    userDetails = data;
    tryLogin();
  });
});
