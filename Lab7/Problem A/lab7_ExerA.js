/* ==========================================
   PROBLEM A: ECOKAMPUS VOLUNTEER DAY
   ========================================== */


/* AUTOMATIC SLIDESHOW */

let slideIndex = 0;

function showSlides() {

    // Get all slideshow images
    let slides = document.querySelectorAll(".slide");

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Move to the next slide
    slideIndex++;

    // Return to the first slide after the last slide
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display the current slide
    slides[slideIndex - 1].style.display = "block";

    // Repeat slideshow every 3 seconds
    setTimeout(showSlides, 3000);
}

// Start slideshow
showSlides();


/* VOLUNTEER REGISTRATION PROGRESS BAR */

// Initial progress value
let progress = 0;

// Get HTML elements
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const progressBar = document.getElementById("bar");
const progressText = document.getElementById("progress-text");
const progressTrack = document.getElementById("progress-track");
const registrationMessage =
    document.getElementById("registration-message");

// Function to update progress bar
function updateProgress() {

    // Update progress bar width
    progressBar.style.width = progress + "%";

    // Display percentage
    progressText.textContent = progress + "% Registered";

    // Update accessible progress value
    progressTrack.setAttribute("aria-valuenow", progress);

    // Check whether registration is full
    if (progress === 100) {

        registrationMessage.textContent = "Registration full!";

        // Disable Join button
        joinButton.disabled = true;

    } else {

        registrationMessage.textContent =
            "Help us reach our volunteer target!";

        joinButton.disabled = false;
    }
}

// Join button click event
joinButton.addEventListener("click", function () {

    // Increase progress by 10%
    if (progress < 100) {
        progress += 10;
    }

    // Update progress bar
    updateProgress();
});

// Reset button click event
resetButton.addEventListener("click", function () {

    // Reset progress to zero
    progress = 0;

    // Update display
    updateProgress();
});


/* FAQ COLLAPSIBLE SECTION */

// Select all FAQ buttons
const faqButtons = document.querySelectorAll(".collapsible");

// Add click event to each FAQ button
faqButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Get the answer panel after the clicked button
        const panel = button.nextElementSibling;

        // Check whether the answer is currently open
        const isOpen = panel.style.display === "block";

        if (isOpen) {

            // Close answer
            panel.style.display = "none";
            button.setAttribute("aria-expanded", "false");

        } else {

            // Open answer
            panel.style.display = "block";
            button.setAttribute("aria-expanded", "true");
        }
    });
});