$(document).ready(function() {
    console.log("hello");

    $("#getTeamsRouteButton").on("click", function() {
        console.log("hello");
        $.getJSON("http://localhost:3000/teams", function(data) {
            $("#routeResponce > p").text(JSON.stringify(data, null, 4));
        }); 
    });
});
