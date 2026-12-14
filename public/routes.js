$(document).ready(function() {
    console.log("hello");

    // routes buttons
    // TODO: auto generate .on(click) for each <a></a> in routes.html
    $("#getTeamsRouteButton").on("click", function() {
        $.getJSON("http://localhost:3000/teams", function(data) {
            $("#routeResponce > p").text(JSON.stringify(data, null, 4));
        }); 
    });
    $("#getResultsRouteButton").on("click", function() {
        $.getJSON("http://localhost:3000/results", function(data) {
            $("#routeResponce > p").text(JSON.stringify(data, null, 4));
        }); 
    });
    $("#getResultsIdRouteButton").on("click", function() {
        $.getJSON("http://localhost:3000/results/464", function(data) {
            $("#routeResponce > p").text(JSON.stringify(data, null, 4));
        }); 
    });
    $("#getMatchShotDataRouteButton").on("click", function() {
        $.getJSON("http://localhost:3000/matchShotData/464", function(data) {
            $("#routeResponce > p").text(JSON.stringify(data, null, 4));
        }); 
    });
    $("#getResultsByWeekRouteButton").on("click", function() {
        $.getJSON("http://localhost:3000/resultsByWeek/2016/1", function(data) {
            $("#routeResponce > p").text(JSON.stringify(data, null, 4));
        }); 
    });
    $("#getTableRouteButton").on("click", function() {
        $.getJSON("http://localhost:3000/table/2016", function(data) {
            $("#routeResponce > p").text(JSON.stringify(data, null, 4));
        }); 
    });
    $("#getResultsByTeamRouteButton").on("click", function() {
        $.getJSON("http://localhost:3000/resultsByTeam/Chelsea/2016", function(data) {
            $("#routeResponce > p").text(JSON.stringify(data, null, 4));
        }); 
    });
});
