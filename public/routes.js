$(document).ready(function() {
    console.log("hello");

    // routes buttons
    // DONE: auto generate .on(click) for each <a></a> in routes.html
    $("#routesDiv tr").each(function() {
        let a = $(this).find("a");
        let btn = $(this).find("input");

        let btnId      = btn.attr("id");
        let routeUsage = a.attr("href");
        console.log(`Generating click event for: ${btnId}`);

        $(`#${btnId}`).on("click", function() {
            console.log(`${btnId} CLICKED`);
            $.getJSON(`${routeUsage}`, function(data) {
                $("#routeResponce code").text(JSON.stringify(data, null, 4));
            }); 
        });
    });
});
