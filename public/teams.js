$("document").ready(function() {

    $.getJSON("http://localhost:3000/teams/", function(data) {
        $.each(data, function(i, value) {
            $("#teamsDiv").append(value.name+"<br>");
        });
    });

});
