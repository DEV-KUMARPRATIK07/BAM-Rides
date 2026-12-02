/* =========================================================
   BAM RIDES — MAIN JAVASCRIPT
   Premium Konark Theme
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       CONFIG
    ===================================================== */

    const BOOKING_KEY = "bamBookings";
    const CAPTAIN_KEY = "bamCaptainApplications";

    const rideData = {
        bike: {
            name: "BAM Bike",
            icon: "🏍️",
            baseFare: 30,
            perKm: 8,
            minFare: 30
        },

        auto: {
            name: "BAM Auto",
            icon: "🛺",
            baseFare: 40,
            perKm: 12,
            minFare: 40
        },

        car: {
            name: "BAM Car",
            icon: "🚗",
            baseFare: 70,
            perKm: 18,
            minFare: 70
        }
    };

    /* =====================================================
       DOM ELEMENTS
    ===================================================== */

    const loader =
        document.getElementById("pageLoader");

    const navbar =
        document.getElementById("navbar");

    const mobileMenuBtn =
        document.getElementById("mobileMenuBtn");

    const mobileMenu =
        document.getElementById("mobileMenu");

    const bookingForm =
        document.getElementById("bookingForm");

    const pickupInput =
        document.getElementById("pickupInput");

    const dropInput =
        document.getElementById("dropInput");

    const farePreview =
        document.getElementById("farePreview");

    const rideCards =
        document.querySelectorAll(".ride-card");

    const bookingModal =
        document.getElementById("bookingModal");

    const modalClose =
        document.getElementById("modalClose");

    const modalPickup =
        document.getElementById("modalPickup");

    const modalDrop =
        document.getElementById("modalDrop");

    const bookingMessage =
        document.getElementById("bookingMessage");

    const bookingConfirmForm =
        document.getElementById("bookingConfirmForm");

    const bookingHistoryList =
        document.getElementById("bookingHistoryList");

    const historyCount =
        document.getElementById("historyCount");

    const historyDetailOverlay =
        document.getElementById("historyDetailOverlay");

    const historyDetailContent =
        document.getElementById("historyDetailContent");

    const bamToast =
        document.getElementById("bamToast");

        /* =====================================================
       CAPTAIN ELEMENT
    ===================================================== */

    const captainSection =
        document.getElementById("captain");

    const captainButton =
        captainSection
            ? captainSection.querySelector(".captain-btn")
            : null;

    /* =====================================================
       STATE
    ===================================================== */

    let selectedRide = "bike";

    let currentFareData = {
        ride: "bike",
        pickup: "",
        drop: "",
        distance: 0,
        baseFare: 30,
        perKm: 8,
        distanceFare: 0,
        totalFare: 30
    };

    /* =====================================================
       LOADER
    ===================================================== */

    window.addEventListener("load", () => {

        setTimeout(() => {

            if (loader) {
                loader.classList.add("hidden");
            }

        }, 700);

    });

    /* =====================================================
       NAVBAR
    ===================================================== */

    window.addEventListener("scroll", () => {

        if (!navbar) return;

        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

    });

    /* =====================================================
       MOBILE MENU
    ===================================================== */

    if (mobileMenuBtn && mobileMenu) {

        mobileMenuBtn.addEventListener("click", () => {

            mobileMenu.classList.toggle("active");

        });

    }

    document
        .querySelectorAll("#mobileMenu a")
        .forEach(link => {

            link.addEventListener("click", () => {

                if (mobileMenu) {
                    mobileMenu.classList.remove("active");
                }

            });

        });

    /* =====================================================
       SMOOTH SCROLL
    ===================================================== */

    document
        .querySelectorAll('a[href^="#"]')
        .forEach(link => {

            link.addEventListener("click", function (e) {

                const targetId =
                    this.getAttribute("href");

                if (
                    !targetId ||
                    targetId === "#"
                ) {
                    return;
                }

                const target =
                    document.querySelector(targetId);

                if (!target) return;

                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            });

        });

    /* =====================================================
       RIDE SELECTION
    ===================================================== */

    rideCards.forEach(card => {

        card.addEventListener("click", (e) => {

            if (
                e.target.tagName === "BUTTON" ||
                e.target.closest("button")
            ) {
                return;
            }

            selectRide(
                card.dataset.ride
            );

        });

        const button =
            card.querySelector("button");

        if (button) {

            button.addEventListener(
                "click",
                (e) => {

                    e.preventDefault();
                    e.stopPropagation();

                    selectRide(
                        card.dataset.ride
                    );

                    const bookingSection =
                        document.getElementById(
                            "booking"
                        );

                    if (bookingSection) {

                        bookingSection.scrollIntoView({
                            behavior: "smooth",
                            block: "center"
                        });

                    }

                }
            );

        }

    });

    function selectRide(type) {

        if (!rideData[type]) return;

        selectedRide = type;

        rideCards.forEach(card => {

            card.classList.remove(
                "selected"
            );

            if (
                card.dataset.ride === type
            ) {

                card.classList.add(
                    "selected"
                );

            }

        });

        calculateAndShowFare();

    }

    /* =====================================================
       GENERATE CONSISTENT DISTANCE
    ===================================================== */

    function generateDistance(
        pickup,
        drop
    ) {

        const p =
            pickup.trim().toLowerCase();

        const d =
            drop.trim().toLowerCase();

        if (!p || !d) {
            return 0;
        }

        if (p === d) {
            return 0.8;
        }

        const combined =
            p + "|" + d;

        let hash = 0;

        for (
            let i = 0;
            i < combined.length;
            i++
        ) {

            hash =
                ((hash << 5) - hash) +
                combined.charCodeAt(i);

            hash |= 0;

        }

        const positiveHash =
            Math.abs(hash);

        const distance =
            3 +
            (positiveHash % 70) /
            10;

        return Number(
            distance.toFixed(1)
        );

    }

    /* =====================================================
       CALCULATE FARE
    ===================================================== */

    function calculateFare(
        type,
        distance
    ) {

        const ride =
            rideData[type];

        if (
            !ride ||
            distance <= 0
        ) {
            return null;
        }

        const distanceFare =
            distance *
            ride.perKm;

        const calculatedFare =
            ride.baseFare +
            distanceFare;

        const totalFare =
            Math.max(
                ride.minFare,
                Math.round(
                    calculatedFare
                )
            );

        return {

            ride: type,

            distance:
                Number(
                    distance.toFixed(1)
                ),

            baseFare:
                ride.baseFare,

            perKm:
                ride.perKm,

            distanceFare:
                Math.round(
                    distanceFare
                ),

            totalFare:
                totalFare

        };

    }

    /* =====================================================
       CALCULATE + SHOW FARE
    ===================================================== */

    function calculateAndShowFare() {

        if (
            !pickupInput ||
            !dropInput
        ) {
            return;
        }

        const pickup =
            pickupInput.value.trim();

        const drop =
            dropInput.value.trim();


        if (
            !pickup ||
            !drop
        ) {

            currentFareData = {

                ride:
                    selectedRide,

                pickup:
                    pickup,

                drop:
                    drop,

                distance:
                    0,

                baseFare:
                    rideData[
                        selectedRide
                    ].baseFare,

                perKm:
                    rideData[
                        selectedRide
                    ].perKm,

                distanceFare:
                    0,

                totalFare:
                    rideData[
                        selectedRide
                    ].minFare

            };

            renderEmptyFare();

            return;

        }

        if (
            pickup.toLowerCase() ===
            drop.toLowerCase()
        ) {

            renderInvalidFare();

            return;

        }

        const distance =
            generateDistance(
                pickup,
                drop
            );

        const fare =
            calculateFare(
                selectedRide,
                distance
            );

        if (!fare) return;

        currentFareData = {

            ...fare,

            pickup:
                pickup,

            drop:
                drop

        };

        renderFare(fare);

    }

    /* =====================================================
       FARE PREVIEW — EMPTY
    ===================================================== */

    function renderEmptyFare() {

        if (!farePreview) return;

        farePreview.innerHTML = `

            <div class="fare-preview-inner">

                <div class="fare-preview-top">

                    <div>

                        <span class="fare-label">
                            ESTIMATED FARE
                        </span>

                        <div class="fare-price">
                            ₹${rideData[
                                selectedRide
                            ].minFare}
                        </div>

                    </div>

                    <div class="fare-ride-badge">

                        ${rideData[
                            selectedRide
                        ].icon}

                        ${rideData[
                            selectedRide
                        ].name}

                    </div>

                </div>

                <div class="fare-status">

                    Enter pickup and drop location

                </div>

            </div>

        `;

    }

    /* =====================================================
       FARE PREVIEW — INVALID
    ===================================================== */

    function renderInvalidFare() {

        if (!farePreview) return;

        farePreview.innerHTML = `

            <div class="fare-preview-inner">

                <div class="fare-preview-top">

                    <div>

                        <span class="fare-label">
                            ESTIMATED FARE
                        </span>

                        <div class="fare-price">
                            --
                        </div>

                    </div>

                    <div class="fare-ride-badge">

                        ${rideData[
                            selectedRide
                        ].icon}

                        ${rideData[
                            selectedRide
                        ].name}

                    </div>

                </div>

                <div class="fare-status error">

                    Please enter different locations

                </div>

            </div>

        `;

    }

    /* =====================================================
       FARE PREVIEW — FULL BREAKDOWN
    ===================================================== */

    function renderFare(fare) {

        if (!farePreview) return;

        const ride =
            rideData[fare.ride];

        farePreview.innerHTML = `

            <div class="fare-preview-inner">

                <div class="fare-preview-top">

                    <div>

                        <span class="fare-label">
                            ESTIMATED FARE
                        </span>

                        <div class="fare-price">
                            ₹${fare.totalFare}
                        </div>

                    </div>

                    <div class="fare-ride-badge">

                        <span>
                            ${ride.icon}
                        </span>

                        ${ride.name}

                    </div>

                </div>

                <div class="fare-breakdown">

                    <div class="fare-row">

                        <span>
                            Base Fare
                        </span>

                        <strong>
                            ₹${fare.baseFare}
                        </strong>

                    </div>

                    <div class="fare-row">

                        <span>
                            Distance
                        </span>

                        <strong>
                            ${fare.distance} km
                        </strong>

                    </div>

                    <div class="fare-row">

                        <span>
                            ₹${fare.perKm}/km ×
                            ${fare.distance} km
                        </span>

                        <strong>
                            ₹${fare.distanceFare}
                        </strong>

                    </div>

                    <div class="fare-row total">

                        <span>
                            Estimated Total
                        </span>

                        <strong>
                            ₹${fare.totalFare}
                        </strong>

                    </div>

                </div>

                <div class="fare-status success">

                    ✓ Fare estimate ready

                </div>

            </div>

        `;

    }

    /* =====================================================
       INPUT LISTENERS
    ===================================================== */

    if (pickupInput) {

        pickupInput.addEventListener(
            "input",
            calculateAndShowFare
        );

    }

    if (dropInput) {

        dropInput.addEventListener(
            "input",
            calculateAndShowFare
        );

    }

    /* =====================================================
       BOOKING FORM
    ===================================================== */

    if (bookingForm) {

        bookingForm.addEventListener(
            "submit",
            (e) => {

                e.preventDefault();

                const pickup =
                    pickupInput
                        ? pickupInput.value.trim()
                        : "";

                const drop =
                    dropInput
                        ? dropInput.value.trim()
                        : "";


                if (
                    !pickup ||
                    !drop
                ) {

                    showToast(
                        "Pickup aur drop location enter karo.",
                        "error"
                    );

                    return;

                }


                if (
                    pickup.toLowerCase() ===
                    drop.toLowerCase()
                ) {

                    showToast(
                        "Pickup aur drop same nahi ho sakte.",
                        "error"
                    );

                    return;

                }

                const distance =
                    generateDistance(
                        pickup,
                        drop
                    );

                const fare =
                    calculateFare(
                        selectedRide,
                        distance
                    );

                if (!fare) {

                    showToast(
                        "Fare calculate nahi ho paaya.",
                        "error"
                    );

                    return;

                }

                currentFareData = {

                    ...fare,

                    pickup:
                        pickup,

                    drop:
                        drop

                };

                openBookingModal();

            }
        );

    }

    /* =====================================================
       OPEN BOOKING MODAL
    ===================================================== */

    function openBookingModal() {

        if (!bookingModal) return;


        if (modalPickup) {

            modalPickup.textContent =
                currentFareData.pickup;

        }


        if (modalDrop) {

            modalDrop.textContent =
                currentFareData.drop;

        }


        if (bookingMessage) {

            bookingMessage.innerHTML = `

                <div class="booking-confirm-summary">

                    <div>

                        <span>
                            Ride
                        </span>

                        <strong>

                            ${rideData[
                                selectedRide
                            ].icon}

                            ${rideData[
                                selectedRide
                            ].name}

                        </strong>

                    </div>

                    <div>

                        <span>
                            Distance
                        </span>

                        <strong>
                            ${currentFareData.distance}
                            km
                        </strong>

                    </div>

                    <div>

                        <span>
                            Fare
                        </span>

                        <strong>
                            ₹${currentFareData.totalFare}
                        </strong>

                    </div>

                </div>

            `;

        }

        bookingModal.classList.add(
            "active"
        );

        document.body.classList.add(
            "modal-open"
        );

    }

    /* =====================================================
       CLOSE BOOKING MODAL
    ===================================================== */

    function closeBookingModal() {

        if (!bookingModal) return;

        bookingModal.classList.remove(
            "active"
        );

        document.body.classList.remove(
            "modal-open"
        );

    }

    if (modalClose) {

        modalClose.addEventListener(
            "click",
            closeBookingModal
        );

    }

    if (bookingModal) {

        bookingModal.addEventListener(
            "click",
            (e) => {

                if (
                    e.target ===
                    bookingModal
                ) {

                    closeBookingModal();

                }

            }
        );

    }

    /* =====================================================
   RIDE LIFECYCLE
===================================================== */

const rideTrackingModal =
    document.getElementById("rideTrackingModal");

const rideTrackingClose =
    document.getElementById("rideTrackingClose");

const trackingTitle =
    document.getElementById("trackingTitle");

const trackingPickup =
    document.getElementById("trackingPickup");

const trackingDrop =
    document.getElementById("trackingDrop");

const trackingStatusMessage =
    document.getElementById("trackingStatusMessage");

const trackingCaptainCard =
    document.getElementById("trackingCaptainCard");

const trackingCaptainName =
    document.getElementById("trackingCaptainName");

const trackingCaptainVehicle =
    document.getElementById("trackingCaptainVehicle");

const trackingCaptainRating =
    document.getElementById("trackingCaptainRating");

const trackingETA =
    document.getElementById("trackingETA");

const trackingFare =
    document.getElementById("trackingFare");

const trackingActionBtn =
    document.getElementById("trackingActionBtn");

const lifecycleSteps =
    document.querySelectorAll(
        ".lifecycle-step"
    );

let activeRideLifecycle = null;

/* Timers used by the frontend ride lifecycle demo.
   They are cleared when the user manually completes a ride. */
let rideLifecycleTimers = [];

/* =====================================================
   OPEN RIDE TRACKING
===================================================== */

function openRideTracking(
    booking
) {

    if (!rideTrackingModal) {
        return;
    }

    activeRideLifecycle = {
        bookingId:
            booking.id,

        currentStep:
            0,

        booking:
            booking
    };

    if (trackingActionBtn) {

        trackingActionBtn.disabled = false;
        trackingActionBtn.classList.remove(
            "completed"
        );

    }

    if (trackingPickup) {

        trackingPickup.textContent =
            booking.pickup;

    }

    if (trackingDrop) {

        trackingDrop.textContent =
            booking.drop;

    }

    if (trackingFare) {

        trackingFare.textContent =
            `₹${booking.fare}`;

    }

    if (trackingCaptainCard) {

        trackingCaptainCard.classList.remove(
            "visible"
        );

    }

    updateRideLifecycleStep(
        0
    );

    rideTrackingModal.classList.add(
        "active"
    );

    document.body.classList.add(
        "modal-open"
    );

    runRideLifecycleDemo();

}

/* =====================================================
   CLOSE RIDE TRACKING
===================================================== */

function closeRideTracking() {

    if (!rideTrackingModal) {
        return;
    }

    rideTrackingModal.classList.remove(
        "active"
    );

    document.body.classList.remove(
        "modal-open"
    );

}

if (rideTrackingClose) {

    rideTrackingClose.addEventListener(
        "click",
        closeRideTracking
    );

}

if (rideTrackingModal) {

    rideTrackingModal.addEventListener(
        "click",
        (e) => {

            if (
                e.target ===
                rideTrackingModal
            ) {

                closeRideTracking();

            }

        }
    );

}

/* =====================================================
   UPDATE LIFECYCLE STEP
===================================================== */

function updateRideLifecycleStep(
    step
) {

    if (activeRideLifecycle) {

        activeRideLifecycle.currentStep = step;

    }

    lifecycleSteps.forEach(
        (element, index) => {

            element.classList.remove(
                "active",
                "completed"
            );


            if (index < step) {

                element.classList.add(
                    "completed"
                );

            }


            if (index === step) {

                element.classList.add(
                    "active"
                );

            }

        }
    );

    const stepNames = [
        "Searching for Captain",
        "Captain Found",
        "Captain Arriving",
        "Ride Started",
        "Ride Completed"
    ];

    const statusMessages = [
        "Finding a nearby BAM captain...",
        "A BAM captain has accepted your ride.",
        "Your captain is coming towards the pickup location.",
        "Your ride has started. Have a safe journey.",
        "Ride completed successfully."
    ];

    const buttonTexts = [
        "Finding Captain...",
        "Captain Found ✓",
        "Captain Arriving...",
        "Complete Ride ✓",
        "Ride Completed ✓"
    ];

    if (trackingTitle) {

        trackingTitle.textContent =
            stepNames[step];

    }

    if (trackingStatusMessage) {

        trackingStatusMessage.textContent =
            statusMessages[step];

    }

    if (trackingActionBtn) {

        trackingActionBtn.textContent =
            buttonTexts[step];

    }

    if (
        activeRideLifecycle &&
        activeRideLifecycle.booking
    ) {

        updateBookingStatus(
            activeRideLifecycle.booking.id,
            stepNames[step]
        );

    }

    /* ---------------------------------------------
       CAPTAIN FOUND
    --------------------------------------------- */

    if (step >= 1) {

        if (trackingCaptainCard) {

            trackingCaptainCard.classList.add(
                "visible"
            );

        }


       if (trackingCaptainName) {

    trackingCaptainName.textContent =
        activeRideLifecycle.booking.captain?.name ||
        "BAM Captain";

}

if (trackingCaptainVehicle) {

    trackingCaptainVehicle.textContent =
        activeRideLifecycle.booking.captain?.vehicle ||
        "BAM Vehicle";

}

if (trackingCaptainRating) {

    trackingCaptainRating.textContent =
        activeRideLifecycle.booking.captain?.rating ||
        "4.9";

}

    }

    /* ---------------------------------------------
       ETA
    --------------------------------------------- */

    if (trackingETA) {

        if (step === 0) {

            trackingETA.textContent =
                "Searching";

        }

        else if (step === 1) {

            trackingETA.textContent =
                "6 min";

        }

        else if (step === 2) {

            trackingETA.textContent =
                "3 min";

        }

        else if (step === 3) {

            trackingETA.textContent =
                "On trip";

        }

        else {

            trackingETA.textContent =
                "Completed";

        }

    }

}

/* =====================================================
   DEMO CAPTAIN
===================================================== */

function getDemoCaptainName(
    rideType
) {

    const names = {

        bike:
            "Rahul Das",

        auto:
            "Sanjay Pradhan",

        car:
            "Amit Behera"

    };

    return (
        names[
            String(
                rideType
            ).toLowerCase()
        ] ||
        "BAM Captain"
    );

}

function getDemoCaptainVehicle(
    rideType
) {

    const vehicles = {

        bike:
            "BAM Bike • OD-07-XX-1234",

        auto:
            "BAM Auto • OD-07-XX-5678",

        car:
            "BAM Car • OD-07-XX-9012"

    };

    return (
        vehicles[
            String(
                rideType
            ).toLowerCase()
        ] ||
        "BAM Vehicle"
    );

}

function getDemoCaptainRating() {

    return "4.9";

}

/* =====================================================
   UPDATE BOOKING STATUS
===================================================== */

function updateBookingStatus(
    bookingId,
    newStatus
) {

    let bookings =
        getBookings();


    const index =
        bookings.findIndex(
            booking =>
                booking.id ===
                bookingId
        );

    if (
        index === -1
    ) {

        return;

    }

    bookings[index].status =
        newStatus;


    bookings[index].statusUpdatedAt =
        Date.now();


    localStorage.setItem(
        BOOKING_KEY,
        JSON.stringify(
            bookings
        )
    );

    renderBookingHistory();
    updateAccountStats();

}

/* =====================================================
   RUN RIDE LIFECYCLE DEMO
===================================================== */

function clearRideLifecycleTimers() {

    rideLifecycleTimers.forEach(
        timerId => clearTimeout(timerId)
    );

    rideLifecycleTimers = [];

}

function runRideLifecycleDemo() {

    if (
        !activeRideLifecycle ||
        !activeRideLifecycle.booking
    ) {

        return;

    }

    clearRideLifecycleTimers();


    const bookingId =
        activeRideLifecycle.booking.id;


    /* SEARCHING */

    updateRideLifecycleStep(
        0
    );

    rideLifecycleTimers.push(
        setTimeout(() => {

            if (
                !isActiveRide(
                    bookingId
                )
            ) {
                return;
            }

            updateRideLifecycleStep(
                1
            );

        }, 3500)
    );

    /* CAPTAIN ARRIVING */

    rideLifecycleTimers.push(
        setTimeout(() => {

            if (
                !isActiveRide(
                    bookingId
                )
            ) {
                return;
            }

            updateRideLifecycleStep(
                2
            );

        }, 6500)
    );

    /* RIDE STARTED */

    rideLifecycleTimers.push(
        setTimeout(() => {

            if (
                !isActiveRide(
                    bookingId
                )
            ) {
                return;
            }

            updateRideLifecycleStep(
                3
            );

        }, 10000)
    );

    /* DEMO AUTO-COMPLETE
       This is only a frontend demo fallback.
       Manual Complete Ride is handled below. */

    rideLifecycleTimers.push(
        setTimeout(() => {

            if (
                !isActiveRide(
                    bookingId
                )
            ) {
                return;
            }

            completeActiveRide(false);

        }, 16000)
    );

}

/* =====================================================
   CHECK ACTIVE RIDE
===================================================== */

function isActiveRide(
    bookingId
) {

    return (
        activeRideLifecycle &&
        activeRideLifecycle.bookingId ===
            bookingId
    );

}

/* =====================================================
   COMPLETE RIDE
===================================================== */

function completeActiveRide(showMessage = true) {

    if (
        !activeRideLifecycle ||
        !activeRideLifecycle.booking
    ) {

        if (showMessage) {

            showToast(
                "No active ride found.",
                "error"
            );

        }

        return false;

    }

    const bookingId =
        activeRideLifecycle.booking.id;

    const bookings =
        getBookings();

    const index =
        bookings.findIndex(
            booking =>
                String(booking.id) ===
                String(bookingId)
        );


    if (index === -1) {

        if (showMessage) {

            showToast(
                "Booking could not be found.",
                "error"
            );

        }

        return false;

    }

    /* Stop all demo timers first so a later timeout
       cannot change Completed back to another status. */

    clearRideLifecycleTimers();


    const completedAt =
        Date.now();


    bookings[index].status =
        "Ride Completed";

    bookings[index].completedAt =
        completedAt;

    bookings[index].statusUpdatedAt =
        completedAt;


    localStorage.setItem(
        BOOKING_KEY,
        JSON.stringify(
            bookings
        )
    );

    activeRideLifecycle.booking =
        bookings[index];

    activeRideLifecycle.currentStep =
        4;


    updateRideLifecycleStep(
        4
    );

    if (trackingActionBtn) {

        trackingActionBtn.textContent =
            "Ride Completed ✓";

        trackingActionBtn.disabled =
            true;

        trackingActionBtn.classList.add(
            "completed"
        );

    }

    renderBookingHistory();
    updateAccountStats();

    if (showMessage) {

        showToast(
            "Ride completed successfully.",
            "success"
        );

    }

    return true;

}

/* =====================================================
   TRACKING ACTION BUTTON
===================================================== */

if (trackingActionBtn) {

    trackingActionBtn.addEventListener(
        "click",
        () => {

            if (!activeRideLifecycle) {

                showToast(
                    "No active ride found.",
                    "error"
                );

                return;

            }

            const currentStep =
                Number(
                    activeRideLifecycle.currentStep
                );


            if (currentStep < 3) {

                showToast(
                    "Please wait until the ride starts.",
                    "error"
                );

                return;

            }

            if (currentStep === 3) {

                completeActiveRide(true);

                return;

            }

            if (currentStep === 4) {

                closeRideTracking();

            }

        }
    );

}

/* =====================================================
   ACCOUNT / PROFILE STATS
===================================================== */

const profileName =
    document.getElementById("profileName");

const profilePhone =
    document.getElementById("profilePhone");

const profileInitial =
    document.getElementById("profileInitial");

const editProfileBtn =
    document.getElementById("editProfileBtn");

const profileModal =
    document.getElementById("profileModal");

const profileModalClose =
    document.getElementById("profileModalClose");

const profileForm =
    document.getElementById("profileForm");

const profileNameInput =
    document.getElementById("profileNameInput");

const profilePhoneInput =
    document.getElementById("profilePhoneInput");

const accountTotalRides =
    document.getElementById("accountTotalRides");

const accountCompletedRides =
    document.getElementById("accountCompletedRides");

const accountCancelledRides =
    document.getElementById("accountCancelledRides");

const PROFILE_KEY = "bamProfile";

function getProfile() {

    try {

        const stored =
            localStorage.getItem(
                PROFILE_KEY
            );

        if (!stored) {
            return {
                name: "BAM Rider",
                phone: "Not added"
            };
        }

        const profile =
            JSON.parse(stored);

        return {
            name: profile.name || "BAM Rider",
            phone: profile.phone || "Not added"
        };

    } catch (error) {

        return {
            name: "BAM Rider",
            phone: "Not added"
        };

    }

}

function renderProfile() {

    const profile =
        getProfile();


    if (profileName) {
        profileName.textContent =
            profile.name;
    }

    if (profilePhone) {
        profilePhone.textContent =
            profile.phone;
    }

    if (profileInitial) {

        const name =
            String(profile.name || "B")
                .trim();

        profileInitial.textContent =
            name ? name.charAt(0).toUpperCase() : "B";

    }

}

function updateAccountStats() {

    const bookings =
        getBookings();


    const total =
        bookings.length;

    const completed =
        bookings.filter(
            booking =>
                String(booking.status || "")
                    .toLowerCase() ===
                "ride completed"
        ).length;

    const cancelled =
        bookings.filter(
            booking =>
                String(booking.status || "")
                    .toLowerCase() ===
                "cancelled"
        ).length;

    if (accountTotalRides) {
        accountTotalRides.textContent =
            total;
    }

    if (accountCompletedRides) {
        accountCompletedRides.textContent =
            completed;
    }

    if (accountCancelledRides) {
        accountCancelledRides.textContent =
            cancelled;
    }

}

function openProfileModal() {

    if (!profileModal) {
        return;
    }

    const profile =
        getProfile();


    if (profileNameInput) {
        profileNameInput.value =
            profile.name === "BAM Rider"
                ? ""
                : profile.name;
    }

    if (profilePhoneInput) {
        profilePhoneInput.value =
            profile.phone === "Not added"
                ? ""
                : profile.phone;
    }

    profileModal.classList.add(
        "active"
    );

    document.body.classList.add(
        "modal-open"
    );

}

function closeProfileModal() {

    if (!profileModal) {
        return;
    }

    profileModal.classList.remove(
        "active"
    );

    document.body.classList.remove(
        "modal-open"
    );

}

if (editProfileBtn) {

    editProfileBtn.addEventListener(
        "click",
        openProfileModal
    );

}

if (profileModalClose) {

    profileModalClose.addEventListener(
        "click",
        closeProfileModal
    );

}

if (profileModal) {

    profileModal.addEventListener(
        "click",
        (event) => {

            if (event.target === profileModal) {
                closeProfileModal();
            }

        }
    );

}

if (profileForm) {

    profileForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();

            const name =
                profileNameInput
                    ? profileNameInput.value.trim()
                    : "";

            const phone =
                profilePhoneInput
                    ? profilePhoneInput.value.trim()
                    : "";

            if (!name) {

                showToast(
                    "Please enter your name.",
                    "error"
                );

                return;

            }

            localStorage.setItem(
                PROFILE_KEY,
                JSON.stringify({
                    name: name,
                    phone: phone || "Not added"
                })
            );

            renderProfile();
            closeProfileModal();

            showToast(
                "Profile updated successfully.",
                "success"
            );

        }
    );

}

renderProfile();
updateAccountStats();

/* =====================================================
   CONFIRM BOOKING
===================================================== */

if (bookingConfirmForm) {

    bookingConfirmForm.addEventListener(
        "submit",
        (e) => {

            e.preventDefault();


            if (
                !currentFareData.pickup ||
                !currentFareData.drop
            ) {

                showToast(
                    "Booking information incomplete.",
                    "error"
                );

                return;

            }

            const assignedCaptain =
    getAvailableApprovedCaptain(
        currentFareData.ride
    ) || {
        id:
            "CAP-" +
            Date.now(),

        name:
            getDemoCaptainName(
                currentFareData.ride
            ),

        vehicle:
            getDemoCaptainVehicle(
                currentFareData.ride
            ),

        rating:
            getDemoCaptainRating()
    };
            
            const booking = {

                id:
                    "BAM" +
                    Date.now(),

                pickup:
                    currentFareData.pickup,

                drop:
                    currentFareData.drop,

                ride:
                    currentFareData.ride,

                rideName:
                    rideData[
                        currentFareData.ride
                    ].name,

                distance:
                    currentFareData.distance,

                baseFare:
                    currentFareData.baseFare,

                perKm:
                    currentFareData.perKm,

                fare:
                    currentFareData.totalFare,

                status:
                    "Searching for Captain",

                date:
                    formatDate(
                        new Date()
                    ),

                time:
                    formatTime(
                        new Date()
                    ),

                createdAt:
                Date.now(),

                 paymentStatus:
                    "Pending",

     captain:
    assignedCaptain,

                 otp:
                     null

                  };

            /* SAVE BOOKING */

            saveBooking(
                booking
            );


            /* CLOSE OLD BOOKING MODAL */

            closeBookingModal();

            if (bookingMessage) {

                bookingMessage.innerHTML =
                    "";

            }

            /* OPEN NEW RIDE TRACKING */

            openRideTracking(
                booking
            );

            showToast(
                "Ride request sent successfully.",
                "success"
            );

        }
    );

}

    /* =====================================================
       LOCAL STORAGE — BOOKINGS
    ===================================================== */

    function getBookings() {

        try {

            const data =
                localStorage.getItem(
                    BOOKING_KEY
                );

            if (!data) {
                return [];
            }

            return JSON.parse(
                data
            );

        } catch (error) {

            console.error(
                "Booking storage error:",
                error
            );

            return [];

        }

    }

    function saveBooking(
        booking
    ) {

        const bookings =
            getBookings();

        bookings.unshift(
            booking
        );

        localStorage.setItem(
            BOOKING_KEY,
            JSON.stringify(
                bookings
            )
        );

        renderBookingHistory();
        updateAccountStats();

    }

    /* =====================================================
       RENDER BOOKING HISTORY
    ===================================================== */

    function renderBookingHistory() {

        if (!bookingHistoryList) {
            return;
        }

        const bookings =
            getBookings();


        updateAccountStats();

        if (historyCount) {

            historyCount.textContent =
                `${bookings.length} ${
                    bookings.length === 1
                        ? "Ride"
                        : "Rides"
                }`;

        }

        if (bookings.length === 0) {

            bookingHistoryList.innerHTML = `

                <div class="history-empty">

                    <div class="history-empty-icon">
                        🛺
                    </div>

                    <h3>
                        No bookings yet
                    </h3>

                    <p>
                        Your completed and confirmed rides
                        will appear here.
                    </p>

                </div>

            `;

            return;

        }

        bookingHistoryList.innerHTML =
            bookings.map(
                booking => {

                    const ride =
                        rideData[
                            booking.ride
                        ] ||
                        rideData.bike;

                    return `

                        <div
                            class="history-card"
                            data-id="${booking.id}"
                        >

                            <div class="history-card-icon">
                                ${ride.icon}
                            </div>

                            <div class="history-card-main">

                                <div class="history-route">

                                    <div class="route-point">

                                        <span
                                            class="route-dot pickup-dot">
                                        </span>

                                        <span>
                                            ${escapeHTML(
                                                booking.pickup
                                            )}
                                        </span>

                                    </div>

                                    <div class="route-line">
                                    </div>

                                    <div class="route-point">

                                        <span
                                            class="route-dot drop-dot">
                                        </span>

                                        <span>
                                            ${escapeHTML(
                                                booking.drop
                                            )}
                                        </span>

                                    </div>

                                </div>

                                <div class="history-meta">

                                    <span>
                                        ${ride.name}
                                    </span>

                                    <span>
                                        ${booking.distance} km
                                    </span>

                                    <span>
                                        ${booking.date}
                                    </span>

                                    <span>
                                        ${booking.time}
                                    </span>

                                </div>

                            </div>

                            <div class="history-card-right">

                                <div class="history-fare">
                                    ₹${booking.fare}
                                </div>

                                <span class="history-status">
                                    ${booking.status}
                                </span>

                            </div>

                        </div>

                    `;

                }
            ).join("");

        document
            .querySelectorAll(
                ".history-card"
            )
            .forEach(card => {

                card.addEventListener(
                    "click",
                    () => {

                        const id =
                            card.dataset.id;

                        openHistoryDetail(
                            id
                        );

                    }
                );

            });

    }

    /* =====================================================
       HISTORY DETAIL
    ===================================================== */

    function openHistoryDetail(
        id
    ) {

        const bookings =
            getBookings();

        const booking =
            bookings.find(
                item =>
                    item.id === id
            );

        if (
            !booking ||
            !historyDetailOverlay ||
            !historyDetailContent
        ) {
            return;
        }

        const ride =
            rideData[
                booking.ride
            ] ||
            rideData.bike;


        historyDetailContent.innerHTML = `

            <div class="history-detail-card">

                <div class="detail-ride-icon">
                    ${ride.icon}
                </div>


                <h3>
                    ${ride.name}
                </h3>


                <div class="detail-status">
                    ✓ ${booking.status}
                </div>

                <div class="detail-route">

                    <div class="detail-location">

                        <span
                            class="detail-dot pickup">
                        </span>

                        <div>

                            <small>
                                PICKUP
                            </small>

                            <strong>
                                ${escapeHTML(
                                    booking.pickup
                                )}
                            </strong>

                        </div>

                    </div>

                    <div class="detail-location">

                        <span
                            class="detail-dot drop">
                        </span>

                        <div>

                            <small>
                                DROP
                            </small>

                            <strong>
                                ${escapeHTML(
                                    booking.drop
                                )}
                            </strong>

                        </div>

                    </div>

                </div>

                <div class="detail-grid">

                    <div>

                        <span>
                            Booking ID
                        </span>

                        <strong>
                            ${booking.id}
                        </strong>

                    </div>

                    <div>

                        <span>
                            Date
                        </span>

                        <strong>
                            ${booking.date}
                        </strong>

                    </div>

                    <div>

                        <span>
                            Distance
                        </span>

                        <strong>
                            ${booking.distance} km
                        </strong>

                    </div>

                    <div>

                        <span>
                            Fare
                        </span>

                        <strong>
                            ₹${booking.fare}
                        </strong>

                    </div>

                    <div>

                         <span>
                            Captain
                        </span>

                         <strong>
                             ${booking.captain?.name || "BAM Captain"}
                         </strong>

                    </div>

                    <div>

                        <span> 
                            Vehicle 
                        </span>

                        <strong>
                            ${booking.captain?.vehicle || "BAM Vehicle"}
                        </strong>

                    </div>

                    <div>

                        <span>
                            Rating
                        </span>

                        <strong>
                            ⭐ ${booking.captain?.rating || "4.9"}
                        </strong>

                    </div>

                    </div>

                    <div class="detail-fare-breakdown">

                    <div>

                        <span>
                            Base Fare
                        </span>

                        <strong>
                            ₹${booking.baseFare}
                        </strong>

                    </div>

                    <div>

                        <span>
                            Distance Charge
                        </span>

                        <strong>
                            ₹${Math.round(
                                booking.distance *
                                booking.perKm
                            )}
                        </strong>

                    </div>

                    <div class="detail-total">

                        <span>
                            Total
                        </span>

                        <strong>
                            ₹${booking.fare}
                        </strong>

                    </div>

                </div>

                <button
                    class="delete-booking-btn"
                    data-delete-id="${booking.id}"
                >

                    Delete Booking

                </button>

            </div>

        `;

        historyDetailOverlay.classList.add(
            "active"
        );

        document.body.classList.add(
            "modal-open"
        );

        const deleteBtn =
            historyDetailContent
                .querySelector(
                    ".delete-booking-btn"
                );

        if (deleteBtn) {

            deleteBtn.addEventListener(
                "click",
                () => {

                    deleteBooking(
                        booking.id
                    );

                    closeHistoryDetail();

                }
            );

        }

    }

    /* =====================================================
       CLOSE HISTORY DETAIL
    ===================================================== */

    function closeHistoryDetail() {

        if (!historyDetailOverlay) {
            return;
        }

        historyDetailOverlay.classList.remove(
            "active"
        );

        document.body.classList.remove(
            "modal-open"
        );

    }

    const historyCloseBtn =
        document.querySelector(
            ".history-detail-close"
        );

    if (historyCloseBtn) {

        historyCloseBtn.addEventListener(
            "click",
            closeHistoryDetail
        );

    }

    if (historyDetailOverlay) {

        historyDetailOverlay.addEventListener(
            "click",
            (e) => {

                if (
                    e.target ===
                    historyDetailOverlay
                ) {

                    closeHistoryDetail();

                }

            }
        );

    }

    /* =====================================================
       DELETE BOOKING
    ===================================================== */

    function deleteBooking(
        id
    ) {

        const bookings =
            getBookings();

        const updated =
            bookings.filter(
                booking =>
                    booking.id !== id
            );

        localStorage.setItem(
            BOOKING_KEY,
            JSON.stringify(
                updated
            )
        );

        renderBookingHistory();

        showToast(
            "Booking deleted.",
            "success"
        );

    }

    /* =====================================================
       CLEAR ALL BOOKINGS
    ===================================================== */

    window.clearBamBookings =
        function () {

            localStorage.removeItem(
                BOOKING_KEY
            );

            renderBookingHistory();

            showToast(
                "Booking history cleared.",
                "success"
            );

        };

    /* =====================================================
       LOCATION BUTTON
    ===================================================== */

    const locationBtn =
        document.querySelector(
            ".location-btn"
        );

    if (locationBtn) {

        locationBtn.addEventListener(
            "click",
            () => {

                if (
                    !navigator.geolocation
                ) {

                    showToast(
                        "Location service available nahi hai.",
                        "error"
                    );

                    return;

                }

                showToast(
                    "Location detect ho rahi hai...",
                    "success"
                );

                navigator.geolocation.getCurrentPosition(

                    position => {

                        const lat =
                            position.coords
                                .latitude;

                        const lon =
                            position.coords
                                .longitude;

                        if (pickupInput) {

                            pickupInput.value =
                                `Current Location (${lat.toFixed(
                                    4
                                )}, ${lon.toFixed(
                                    4
                                )})`;

                        }

                        calculateAndShowFare();

                        showToast(
                            "Current location selected.",
                            "success"
                        );

                    },

                    () => {

                        showToast(
                            "Location permission allow karo.",
                            "error"
                        );

                    }

                );

            }
        );

    }

    /* =====================================================
       CAPTAIN SYSTEM
    ===================================================== */

    if (captainButton) {

        captainButton.addEventListener(
            "click",
            openCaptainModal
        );

    }

    function openCaptainModal() {

        let modal =
            document.getElementById(
                "captainModal"
            );

        if (!modal) {

            createCaptainModal();

            modal =
                document.getElementById(
                    "captainModal"
                );

        }

        if (!modal) return;

        modal.classList.add(
            "active"
        );

        document.body.classList.add(
            "modal-open"
        );

        const nameInput =
            document.getElementById(
                "captainName"
            );

        if (nameInput) {

            setTimeout(() => {
                nameInput.focus();
            }, 100);

        }

    }

    /* =====================================================
       CREATE CAPTAIN MODAL
    ===================================================== */

    function createCaptainModal() {

        const modal =
            document.createElement(
                "div"
            );

        modal.id =
            "captainModal";

        modal.className =
            "captain-modal";

        modal.innerHTML = `

            <div class="captain-modal-card">

                <button
                    type="button"
                    class="captain-modal-close"
                    id="captainModalClose"
                    aria-label="Close"
                >
                    ×
                </button>

                <div class="captain-modal-header">

                    <span class="section-label">
                        BECOME A CAPTAIN
                    </span>

                    <h2>
                        Join BAM Rides
                    </h2>

                    <p>
                        Fill in your details and
                        submit your captain application.
                    </p>

                </div>

                <form
                    id="captainForm"
                    class="captain-form"
                >

                    <div class="captain-form-group">

                        <label for="captainName">
                            Full Name
                        </label>

                        <input
                            type="text"
                            id="captainName"
                            name="name"
                            placeholder="Enter your full name"
                            autocomplete="name"
                            required
                        >

                    </div>

                    <div class="captain-form-group">

                        <label for="captainMobile">
                            Mobile Number
                        </label>

                        <input
                            type="tel"
                            id="captainMobile"
                            name="mobile"
                            placeholder="10-digit mobile number"
                            maxlength="10"
                            inputmode="numeric"
                            autocomplete="tel"
                            required
                        >

                    </div>

                    <!-- VEHICLE TYPE -->

                    <div class="captain-form-group">

                        <label for="captainVehicle">
                            Vehicle Type
                        </label>

                        <select
                            id="captainVehicle"
                            name="vehicle"
                            required
                        >

                            <option value="">
                                Select vehicle
                            </option>

                            <option value="Bike">
                                Bike
                            </option>

                            <option value="Auto">
                                Auto
                            </option>

                            <option value="Car">
                                Car
                            </option>

                        </select>

                    </div>

                    <!-- FUEL TYPE -->

                    <div class="captain-form-group">

                        <label for="captainFuel">
                            Fuel Type
                        </label>

                        <select
                            id="captainFuel"
                            name="fuel"
                            required
                        >

                            <option value="">
                                Select vehicle first
                            </option>

                        </select>

                    </div>

                    <!-- EXPERIENCE -->

                    <div class="captain-form-group">

                        <label for="captainExperience">
                            Experience
                        </label>

                        <select
                            id="captainExperience"
                            name="experience"
                            required
                        >

                            <option value="">
                                Select experience
                            </option>

                            <option value="Less than 1 year">
                                Less than 1 year
                            </option>

                            <option value="1-3 years">
                                1-3 years
                            </option>

                            <option value="3-5 years">
                                3-5 years
                            </option>

                            <option value="5+ years">
                                5+ years
                            </option>

                        </select>

                    </div>

                    <div class="captain-form-group">

                        <label for="captainArea">
                            City / Area
                        </label>

                        <input
                            type="text"
                            id="captainArea"
                            name="area"
                            placeholder="Example: Berhampur, Odisha"
                            required
                        >

                    </div>

                    <div
                        id="captainFormMessage"
                        class="captain-form-message"
                    >
                    </div>

                    <button
                        type="submit"
                        class="captain-submit-btn"
                    >
                        Submit Application
                    </button>

                </form>

                <div
                    id="captainSuccess"
                    class="captain-success"
                >

                    <div class="captain-success-icon">
                        ✓
                    </div>

                    <h3>
                        Application Submitted
                    </h3>

                    <p>
                        Thank you for your interest in
                        becoming a BAM Captain.
                    </p>

                    <div
                        class="captain-application-id"
                        id="captainApplicationId"
                    >
                    </div>

                    <button
                        type="button"
                        class="captain-success-btn"
                        id="captainSuccessClose"
                    >
                        Done
                    </button>

                </div>

            </div>

        `;

        document.body.appendChild(
            modal
        );

        /* =================================================
           CLOSE BUTTON
        ================================================= */

        const closeButton =
            document.getElementById(
                "captainModalClose"
            );

        if (closeButton) {

            closeButton.addEventListener(
                "click",
                closeCaptainModal
            );

        }

        /* =================================================
           OUTSIDE CLICK
        ================================================= */

        modal.addEventListener(
            "click",
            (e) => {

                if (
                    e.target === modal
                ) {

                    closeCaptainModal();

                }

            }
        );

        /* =================================================
           FORM SUBMIT
        ================================================= */

        const form =
            document.getElementById(
                "captainForm"
            );

        if (form) {

            form.addEventListener(
                "submit",
                handleCaptainSubmit
            );

        }

        /* =================================================
           SUCCESS CLOSE
        ================================================= */

        const successClose =
            document.getElementById(
                "captainSuccessClose"
            );

        if (successClose) {

            successClose.addEventListener(
                "click",
                closeCaptainModal
            );

        }

        /* =================================================
           MOBILE NUMBER ONLY
        ================================================= */

        const mobileInput =
            document.getElementById(
                "captainMobile"
            );

        if (mobileInput) {

            mobileInput.addEventListener(
                "input",
                () => {

                    mobileInput.value =
                        mobileInput.value
                            .replace(/\D/g, "")
                            .slice(0, 10);

                }
            );

        }

        /* =================================================
           FUEL TYPE — VEHICLE BASED
        ================================================= */

        const vehicleInput =
            document.getElementById(
                "captainVehicle"
            );

        const fuelInput =
            document.getElementById(
                "captainFuel"
            );

        if (
            vehicleInput &&
            fuelInput
        ) {

            function updateFuelOptions() {

                const vehicle =
                    vehicleInput.value;

                fuelInput.innerHTML = "";

                const defaultOption =
                    document.createElement(
                        "option"
                    );

                defaultOption.value = "";

                if (!vehicle) {

                    defaultOption.textContent =
                        "Select vehicle first";

                    fuelInput.appendChild(
                        defaultOption
                    );

                    fuelInput.disabled = true;

                    return;

                }

                defaultOption.textContent =
                    "Select fuel type";

                fuelInput.appendChild(
                    defaultOption
                );

                let options = [];

                /* -----------------------------
                   BIKE
                ----------------------------- */

                if (vehicle === "Bike") {

                    options = [
                        "Petrol",
                        "EV"
                    ];

                }

                /* -----------------------------
                   AUTO
                ----------------------------- */

                else if (vehicle === "Auto") {

                    options = [
                        "Fuel",
                        "EV"
                    ];

                }

                /* -----------------------------
                   CAR
                ----------------------------- */

                else if (vehicle === "Car") {

                    options = [
                        "Fuel",
                        "EV"
                    ];

                }

                options.forEach(
                    fuel => {

                        const option =
                            document.createElement(
                                "option"
                            );

                        option.value =
                            fuel;

                        option.textContent =
                            fuel;

                        fuelInput.appendChild(
                            option
                        );

                    }
                );

                fuelInput.disabled = false;

            }

            vehicleInput.addEventListener(
                "change",
                updateFuelOptions
            );

            updateFuelOptions();

        }

    }

    /* =====================================================
       CLOSE CAPTAIN MODAL
    ===================================================== */

    function closeCaptainModal() {

        const modal =
            document.getElementById(
                "captainModal"
            );

        if (!modal) return;

        modal.classList.remove(
            "active"
        );

        document.body.classList.remove(
            "modal-open"
        );

    }

    /* =====================================================
       GET CAPTAIN APPLICATIONS
    ===================================================== */

    function getCaptainApplications() {

        try {

            const data =
                localStorage.getItem(
                    CAPTAIN_KEY
                );

            if (!data) {
                return [];
            }

            return JSON.parse(
                data
            );

        } catch (error) {

            console.error(
                "Captain storage error:",
                error
            );

            return [];

        }

    }

      /* =====================================================
   GET APPROVED CAPTAIN FOR RIDE
===================================================== */

    function getAvailableApprovedCaptain(rideType) {

    const applications =
        getCaptainApplications();

    const requiredVehicle =
        String(rideType || "").toLowerCase();

    const approvedCaptain =
        applications.find(
            application => {

                const captainStatus =
                    String(
                        application.status || ""
                    ).toLowerCase();

                const captainVehicle =
                    String(
                        application.vehicle || ""
                    ).toLowerCase();

                return (
                    captainStatus === "approved" &&
                    captainVehicle === requiredVehicle
                );

            }
        );

    if (!approvedCaptain) {

        return null;

    }

    return {
        id:
            approvedCaptain.id,

        name:
            approvedCaptain.name,

        vehicle:
            approvedCaptain.vehicle,

        rating:
            approvedCaptain.rating ||
            "4.9"
    };

}

    /* =====================================================
       SAVE CAPTAIN APPLICATION
    ===================================================== */

    function saveCaptainApplication(
        application
    ) {

        const applications =
            getCaptainApplications();

        applications.unshift(
            application
        );

        localStorage.setItem(
            CAPTAIN_KEY,
            JSON.stringify(
                applications
            )
        );

    }

    /* =====================================================
       HANDLE CAPTAIN FORM
    ===================================================== */

    function handleCaptainSubmit(
        e
    ) {

        e.preventDefault();


        const nameInput =
            document.getElementById(
                "captainName"
            );

        const mobileInput =
            document.getElementById(
                "captainMobile"
            );

        const vehicleInput =
            document.getElementById(
                "captainVehicle"
            );

        const fuelInput =
            document.getElementById(
                "captainFuel"
            );

        const experienceInput =
            document.getElementById(
                "captainExperience"
            );

        const areaInput =
            document.getElementById(
                "captainArea"
            );

        const message =
            document.getElementById(
                "captainFormMessage"
            );

        const name =
            nameInput
                ? nameInput.value.trim()
                : "";

        const mobile =
            mobileInput
                ? mobileInput.value.trim()
                : "";

        const vehicle =
            vehicleInput
                ? vehicleInput.value
                : "";

        const fuel =
            fuelInput
                ? fuelInput.value
                : "";

        const experience =
            experienceInput
                ? experienceInput.value
                : "";

        const area =
            areaInput
                ? areaInput.value.trim()
                : "";


        /* =================================================
           VALIDATION
        ================================================= */

        if (
            name.length < 3
        ) {

            setCaptainMessage(
                message,
                "Please enter a valid full name.",
                "error"
            );

            return;

        }

        if (
            !/^[6-9]\d{9}$/.test(
                mobile
            )
        ) {

            setCaptainMessage(
                message,
                "Please enter a valid 10-digit mobile number.",
                "error"
            );

            return;

        }

        if (!vehicle) {

            setCaptainMessage(
                message,
                "Please select your vehicle type.",
                "error"
            );

            return;

        }

        if (!fuel) {

            setCaptainMessage(
                message,
                "Please select your fuel type.",
                "error"
            );

            return;

        }

        if (!experience) {

            setCaptainMessage(
                message,
                "Please select your driving experience.",
                "error"
            );

            return;

        }

        if (
            area.length < 2
        ) {

            setCaptainMessage(
                message,
                "Please enter your city or area.",
                "error"
            );

            return;

        }

        /* =================================================
           DUPLICATE CHECK
        ================================================= */

        const applications =
            getCaptainApplications();

        const duplicate =
            applications.find(
                application =>
                    application.mobile === mobile
            );


        if (duplicate) {

            setCaptainMessage(
                message,
                "An application with this mobile number already exists.",
                "error"
            );

            return;

        }

        /* =================================================
           CREATE APPLICATION
        ================================================= */

        const application = {

            id:
                "CAP" +
                Date.now(),

            name:
                name,

            mobile:
                mobile,

            vehicle:
                vehicle,

            fuel:
                fuel,

            experience:
                experience,

            area:
                area,

            status:
                "Submitted",

            date:
                formatDate(
                    new Date()
                ),

            time:
                formatTime(
                    new Date()
                ),

            createdAt:
                Date.now()

        };

        saveCaptainApplication(
            application
        );

        /* =================================================
           SHOW SUCCESS
        ================================================= */

        const form =
            document.getElementById(
                "captainForm"
            );

        const success =
            document.getElementById(
                "captainSuccess"
            );

        const applicationId =
            document.getElementById(
                "captainApplicationId"
            );

        if (form) {

            form.style.display =
                "none";

        }

        if (message) {

            message.textContent =
                "";

            message.className =
                "captain-form-message";

        }

        if (
            applicationId
        ) {

            applicationId.innerHTML = `

                <strong>
                    Application ID
                </strong>

                <br>

                ${application.id}

                <br><br>

                <span>
                    ${application.vehicle}
                    •
                    ${application.fuel}
                </span>

            `;

        }

        if (success) {

            success.classList.add(
                "show"
            );

        }

        showToast(
            "Captain application submitted successfully.",
            "success"
        );

    }

    /* =====================================================
       CAPTAIN FORM MESSAGE
    ===================================================== */

    function setCaptainMessage(
        element,
        message,
        type
    ) {

        if (!element) return;

        element.textContent =
            message;

        element.className =
            `captain-form-message ${type}`;

    }

    /* =====================================================
       TOAST
    ===================================================== */

    function showToast(
        message,
        type = "success"
    ) {

        if (!bamToast) return;

        bamToast.textContent =
            message;

        bamToast.className =
            "bam-toast show " +
            type;


        clearTimeout(
            showToast.timer
        );

        showToast.timer =
            setTimeout(() => {

                bamToast.classList.remove(
                    "show"
                );

            }, 2800);

    }

    /* =====================================================
       REVEAL ANIMATION
    ===================================================== */

    const revealElements =
        document.querySelectorAll(
            ".reveal, .section-heading, .ride-card, .why-card, .safety-card"
        );

    if (
        "IntersectionObserver" in window
    ) {

        const observer =
            new IntersectionObserver(
                entries => {

                    entries.forEach(
                        entry => {

                            if (
                                entry.isIntersecting
                            ) {

                                entry.target.classList.add(
                                    "visible"
                                );

                                observer.unobserve(
                                    entry.target
                                );

                            }

                        }
                    );

                },
                {
                    threshold: 0.12
                }
            );

        revealElements.forEach(
            element => {

                observer.observe(
                    element
                );

            }
        );

    }

    /* =====================================================
       ACTIVE NAV
    ===================================================== */

    const sections =
        document.querySelectorAll(
            "section[id]"
        );

    const navLinks =
        document.querySelectorAll(
            ".nav-links a"
        );


    window.addEventListener(
        "scroll",
        () => {

            let current =
                "";

            sections.forEach(
                section => {

                    const sectionTop =
                        section.offsetTop -
                        150;

                    if (
                        window.scrollY >=
                        sectionTop
                    ) {

                        current =
                            section.getAttribute(
                                "id"
                            );

                    }

                }
            );

            navLinks.forEach(
                link => {

                    link.classList.remove(
                        "active"
                    );


                    const href =
                        link.getAttribute(
                            "href"
                        );

                    if (
                        href ===
                        `#${current}`
                    ) {

                        link.classList.add(
                            "active"
                        );

                    }

                }
            );

        }
    );

    /* =====================================================
       CURRENT YEAR
    ===================================================== */

    const yearElements =
        document.querySelectorAll(
            "[data-current-year]"
        );

    yearElements.forEach(
        element => {

            element.textContent =
                new Date()
                    .getFullYear();

        }
    );

    /* =====================================================
       KEYBOARD SHORTCUT
       "/" = focus pickup input
    ===================================================== */

    document.addEventListener(
        "keydown",
        (e) => {

            if (
                e.key === "/" &&
                document.activeElement.tagName !== "INPUT" &&
                document.activeElement.tagName !== "TEXTAREA"
            ) {

                e.preventDefault();

                if (pickupInput) {

                    pickupInput.focus();

                }

            }

            if (
                e.key === "Escape"
            ) {

                closeBookingModal();

                closeHistoryDetail();

                closeCaptainModal();

            }

        }
    );

    /* =====================================================
       HTML ESCAPE
    ===================================================== */

    function escapeHTML(
        value
    ) {

        return String(
            value
        )
            .replaceAll(
                "&",
                "&amp;"
            )
            .replaceAll(
                "<",
                "&lt;"
            )
            .replaceAll(
                ">",
                "&gt;"
            )
            .replaceAll(
                '"',
                "&quot;"
            )
            .replaceAll(
                "'",
                "&#039;"
            );

    }

    /* =====================================================
       DATE FORMAT
    ===================================================== */

    function formatDate(
        date
    ) {

        return date.toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );

    }

    /* =====================================================
       TIME FORMAT
    ===================================================== */

    function formatTime(
        date
    ) {

        return date.toLocaleTimeString(
            "en-IN",
            {
                hour: "2-digit",
                minute: "2-digit"
            }
        );

    }

    /* =====================================================
       INITIAL LOAD
    ===================================================== */

    renderBookingHistory();

    selectRide("bike");

    console.log(
        "%c BAM RIDES ",
        "font-size:18px;font-weight:bold;"
    );

    console.log(
        "Konark-inspired ride booking experience."
    );

    console.log(
        "Captain application system ready."
    );

    /* =====================================================
   CAPTAIN APPLICATION STATUS
===================================================== */

const captainStatusBtn =
    document.getElementById(
        "checkCaptainStatusBtn"
    );

if (captainStatusBtn) {

    captainStatusBtn.addEventListener(
        "click",
        checkCaptainApplicationStatus
    );

}

const captainStatusIdInput =
    document.getElementById(
        "captainStatusId"
    );

if (captainStatusIdInput) {

    captainStatusIdInput.addEventListener(
        "keydown",
        (e) => {

            if (
                e.key === "Enter"
            ) {

                e.preventDefault();

                checkCaptainApplicationStatus();

            }

        }
    );

}

/* =====================================================
   CHECK CAPTAIN APPLICATION STATUS
===================================================== */

function checkCaptainApplicationStatus() {

    const input =
        document.getElementById(
            "captainStatusId"
        );

    const message =
        document.getElementById(
            "captainStatusMessage"
        );

    const result =
        document.getElementById(
            "captainStatusResult"
        );

    if (!input) {
        return;
    }

    const applicationId =
        input.value.trim();


    if (message) {

        message.textContent =
            "";

        message.className =
            "captain-status-message";

    }

    if (result) {

        result.classList.remove(
            "show"
        );

    }

    if (!applicationId) {

        showCaptainStatusMessage(
            "Please enter your application ID.",
            "error"
        );

        return;

    }

    let applications = [];

    try {

        const stored =
            localStorage.getItem(
                CAPTAIN_KEY
            );

        if (stored) {

            applications =
                JSON.parse(
                    stored
                );

        }

    } catch (error) {

        console.error(
            "Captain status storage error:",
            error
        );

        showCaptainStatusMessage(
            "Unable to check application status.",
            "error"
        );

        return;

    }

    const application =
        applications.find(
            item =>
                String(
                    item.id
                ).toLowerCase() ===
                applicationId.toLowerCase()
        );

    if (!application) {

        showCaptainStatusMessage(
            "Application not found. Please check your Application ID.",
            "error"
        );

        return;

    }

    renderCaptainStatus(
        application
    );

}

/* =====================================================
   SHOW STATUS MESSAGE
===================================================== */

function showCaptainStatusMessage(
    message,
    type = ""
) {

    const element =
        document.getElementById(
            "captainStatusMessage"
        );

    if (!element) {
        return;
    }

    element.textContent =
        message;


    element.className =
        `captain-status-message ${type}`;

}

/* =====================================================
   RENDER CAPTAIN STATUS
===================================================== */

function renderCaptainStatus(
    application
) {

    const result =
        document.getElementById(
            "captainStatusResult"
        );


    if (!result) {
        return;
    }

    const applicationId =
        document.getElementById(
            "statusApplicationId"
        );

    const captainName =
        document.getElementById(
            "statusCaptainName"
        );

    const captainMobile =
        document.getElementById(
            "statusCaptainMobile"
        );

    const captainVehicle =
        document.getElementById(
            "statusCaptainVehicle"
        );

    const captainFuel =
        document.getElementById(
            "statusCaptainFuel"
        );

    const captainExperience =
        document.getElementById(
            "statusCaptainExperience"
        );

    const captainArea =
        document.getElementById(
            "statusCaptainArea"
        );

    const submittedDate =
        document.getElementById(
            "statusSubmittedDate"
        );

    const submittedTime =
        document.getElementById(
            "statusSubmittedTime"
        );

    const badge =
        document.getElementById(
            "statusBadge"
        );

    if (applicationId) {

        applicationId.textContent =
            application.id;

    }

    if (captainName) {

        captainName.textContent =
            application.name;

    }

    if (captainMobile) {

        captainMobile.textContent =
            application.mobile;

    }

    if (captainVehicle) {

        captainVehicle.textContent =
            application.vehicle;

    }

    if (captainFuel) {

        captainFuel.textContent =
            application.fuel ||
            "Not specified";

    }

    if (captainExperience) {

        captainExperience.textContent =
            application.experience;

    }

    if (captainArea) {

        captainArea.textContent =
            application.area;

    }

    if (submittedDate) {

        submittedDate.textContent =
            application.date;

    }

    if (submittedTime) {

        submittedTime.textContent =
            application.time;

    }

    if (badge) {

        const status =
            application.status ||
            "Submitted";


        badge.textContent =
            status;


        badge.className =
            "captain-status-badge";


        if (
            status.toLowerCase() ===
            "approved"
        ) {

            badge.classList.add(
                "approved"
            );

        }

        if (
            status.toLowerCase() ===
            "rejected"
        ) {

            badge.classList.add(
                "rejected"
            );

        }

    }

    updateCaptainStatusTimeline(
        application.status
    );

    result.classList.add(
        "show"
    );

}

/* =====================================================
   UPDATE CAPTAIN STATUS TIMELINE
===================================================== */

function updateCaptainStatusTimeline(
    status
) {

    const steps =
        document.querySelectorAll(
            ".status-step"
        );


    if (!steps.length) {
        return;
    }

    steps.forEach(
        step => {

            step.classList.remove(
                "active"
            );

            step.classList.remove(
                "rejected"
            );

        }
    );

    const normalizedStatus =
        String(
            status ||
            "Submitted"
        ).toLowerCase();

    /* ---------------------------------------------
       APPROVED
    --------------------------------------------- */

    if (
        normalizedStatus ===
        "approved"
    ) {

        steps.forEach(
            step => {

                step.classList.add(
                    "active"
                );

            }
        );

        return;

    }

    /* ---------------------------------------------
       REJECTED
    --------------------------------------------- */

    if (
        normalizedStatus ===
        "rejected"
    ) {

        if (steps[0]) {

            steps[0].classList.add(
                "active"
            );

        }

        if (steps[1]) {

            steps[1].classList.add(
                "active"
            );

            steps[1].classList.add(
                "rejected"
            );

        }

        return;

    }

    /* ---------------------------------------------
       DEFAULT — SUBMITTED
    --------------------------------------------- */

    if (steps[0]) {

        steps[0].classList.add(
            "active"
        );

    }

}

/* =====================================================
   GET CAPTAIN APPLICATION BY ID
===================================================== */

function getCaptainApplicationById(
    applicationId
) {

    if (!applicationId) {
        return null;
    }

    let applications = [];

    try {

        const stored =
            localStorage.getItem(
                CAPTAIN_KEY
            );


        if (!stored) {
            return null;
        }

        applications =
            JSON.parse(
                stored
            );

    } catch (error) {

        console.error(
            "Captain application read error:",
            error
        );

        return null;

    }

    return applications.find(
        application =>
            String(
                application.id
            ).toLowerCase() ===
            String(
                applicationId
            ).trim().toLowerCase()
    ) || null;

}

/* =====================================================
   UPDATE CAPTAIN APPLICATION STATUS
===================================================== */

function updateCaptainApplicationStatus(
    applicationId,
    newStatus
) {

    if (
        !applicationId ||
        !newStatus
    ) {

        return {
            success: false,
            message:
                "Application ID and status are required."
        };

    }

    const allowedStatuses = [
        "Submitted",
        "Approved",
        "Rejected"
    ];

    const matchedStatus =
        allowedStatuses.find(
            status =>
                status.toLowerCase() ===
                String(
                    newStatus
                ).trim().toLowerCase()
        );

    if (!matchedStatus) {

        return {
            success: false,
            message:
                "Invalid application status."
        };

    }

    let applications = [];

    try {

        const stored =
            localStorage.getItem(
                CAPTAIN_KEY
            );

        if (stored) {

            applications =
                JSON.parse(
                    stored
                );

        }

    } catch (error) {

        console.error(
            "Captain status update error:",
            error
        );

        return {
            success: false,
            message:
                "Unable to read captain applications."
        };

    }

    const index =
        applications.findIndex(
            application =>
                String(
                    application.id
                ).toLowerCase() ===
                String(
                    applicationId
                ).trim().toLowerCase()
        );

    if (index === -1) {

        return {
            success: false,
            message:
                "Application not found."
        };

    }

    applications[index].status =
        matchedStatus;

    applications[index].statusUpdatedAt =
        Date.now();

    applications[index].statusUpdatedDate =
        formatDate(
            new Date()
        );

    applications[index].statusUpdatedTime =
        formatTime(
            new Date()
        );

    try {

        localStorage.setItem(
            CAPTAIN_KEY,
            JSON.stringify(
                applications
            )
        );

    } catch (error) {

        console.error(
            "Captain status save error:",
            error
        );

        return {
            success: false,
            message:
                "Unable to save application status."
        };

    }

    /*
       If the same application is currently
       being checked in the Captain Status
       section, refresh the visible result.
    */

    const currentStatusId =
        document.getElementById(
            "captainStatusId"
        );

    if (
        currentStatusId &&
        currentStatusId.value.trim().toLowerCase() ===
        String(
            applicationId
        ).trim().toLowerCase()
    ) {

        const updatedApplication =
            applications[index];


        renderCaptainStatus(
            updatedApplication
        );

    }

    return {
        success: true,
        message:
            `Application ${applications[index].id} is now ${matchedStatus}.`,
        application:
            applications[index]
    };

}

/* =====================================================
   GLOBAL ADMIN STATUS FUNCTION
   ---------------------------------------------
   Ye function browser console ya future
   Admin Panel se use kiya ja sakta hai.

   Example:

   updateCaptainApplicationStatus(
       "CAP123456789",
       "Approved"
   );

   or

   updateCaptainApplicationStatus(
       "CAP123456789",
       "Rejected"
   );
===================================================== */

window.updateCaptainApplicationStatus =
    updateCaptainApplicationStatus;

/* =====================================================
   ADMIN STATUS BUTTON SUPPORT
   ---------------------------------------------
   Agar future Admin Panel mein buttons ko
   ye attributes diye jayenge:

   data-captain-id="CAP123"
   data-captain-status="Approved"

   to ye automatically kaam karega.
===================================================== */

const captainAdminStatusButtons =
    document.querySelectorAll(
        "[data-captain-status]"
    );

if (
    captainAdminStatusButtons.length
) {

    captainAdminStatusButtons.forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    const applicationId =
                        button.getAttribute(
                            "data-captain-id"
                        );


                    const newStatus =
                        button.getAttribute(
                            "data-captain-status"
                        );

                    const result =
                        updateCaptainApplicationStatus(
                            applicationId,
                            newStatus
                        );

                    if (result.success) {

                        button.classList.add(
                            "status-updated"
                        );

                    }

                    if (
                        typeof window.showToast ===
                        "function"
                    ) {

                        window.showToast(
                            result.message
                        );

                    } else {

                        console.log(
                            result.message
                        );

                    }

                }
            );

        }
    );

}

/* =====================================================
   FINAL CAPTAIN STATUS READY
===================================================== */

console.log(
    "Captain application status system ready."
);

console.log(
    "BAM Ride completion + account stats system ready."
);

});