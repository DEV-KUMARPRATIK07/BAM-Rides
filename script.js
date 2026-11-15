console.log("Odisha Ride App Started");


// =========================
// 1. BOOK A RIDE BUTTON
// =========================

let bookRideBtn =
    document.getElementById("bookRideBtn");

bookRideBtn.addEventListener("click", function () {

    alert("Ride booking started!");

});


// =========================
// 2. FIND A RIDE BUTTON
// =========================

let findRideBtn =
    document.getElementById("findRideBtn");


findRideBtn.addEventListener("click", function () {


    // Get user input

    let pickup =
        document.getElementById("pickup").value;

    let destination =
        document.getElementById("destination").value;


    // Get result elements

    let rideMessage =
        document.getElementById("rideMessage");

    let fareDisplay =
        document.getElementById("fareDisplay");


    // =========================
    // CHECK EMPTY INPUT
    // =========================

    if (
        pickup === "" ||
        destination === ""
    ) {

        rideMessage.textContent =
            "Please enter pickup and destination.";

        fareDisplay.textContent = "";

        return;

    }


    // =========================
    // FAKE DISTANCE FOR PRACTICE
    // =========================

    let distance = 15;


    // =========================
    // FARE CALCULATION
    // =========================

    let farePerKm;

    if (distance <= 10) {

        farePerKm = 12;

    } else {

        farePerKm = 10;

    }


    let fare =
        distance * farePerKm;


    // =========================
    // SHOW RESULT ON WEBPAGE
    // =========================

    rideMessage.textContent =
        "Ride available from " +
        pickup +
        " to " +
        destination;


    fareDisplay.textContent =
        "Estimated Fare: ₹" + fare;

});