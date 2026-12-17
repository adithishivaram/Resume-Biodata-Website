
document.addEventListener("DOMContentLoaded", function () {

    console.log("Resume and Bio-data Website Loaded Successfully!");

    // Welcome message
    const heading = document.querySelector(".hero h1");

    if (heading) {
        heading.addEventListener("click", function () {
            alert("Welcome to my Resume and Bio-data Website!");
        });
    }

});
