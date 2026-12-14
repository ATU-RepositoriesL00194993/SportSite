$(document).ready(function() {
    console.log("hello");

    // routes buttons
    // DONE: auto generate .on(click) for each <a></a> in routes.html
    $("#routesDiv a").each(function() {
        let routeExample = $(this).text().slice(1);
        console.log(routeExample);

        // to get route -> take only part before first /
        // example - results/464 -> results
        let route = routeExample.split("/")[0];
        console.log(`Generating click event for: ${route}`);

        $(`#${route}RouteButton`).on("click", function() {
            console.log("CLICKED");
            $.getJSON(`http://localhost:3000/${routeExample}`, function(data) {
                $("#routeResponce code").text(JSON.stringify(data, null, 4));
            }); 
        });
    });
});
