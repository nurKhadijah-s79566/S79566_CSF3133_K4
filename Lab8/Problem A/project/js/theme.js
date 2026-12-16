const currentYear = new
Date().getFullYear();
document.getElementById("currentYear").
textContent = currentYear;

const navLinks = document.querySelectorAll
('.navbar .nav-link[href^="#"]');
navLinks.forEach(function(link)
{
link.addEventListener(click", function(event)
{
const targetId = link.getAttribute("href");
const targetSection = document.querySelector(targetId);

// Get the current year from the computer
const currentYear = new Date().getFullYear();

// Display the year in the footer
document.getElementById("currentYear").textContent = currentYear;

// Select all navigation links
const navLinks = document.querySelectorAll(
    '.navbar .nav-link[href^="#"]'
);

// Add smooth scrolling to navigation links
navLinks.forEach(function(link) {
    link.addEventListener("click", function(event) {
        const targetId = link.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            event.preventDefault();
            targetSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    });

});



/* CLOSE MOBILE NAVBAR AFTER CLICK */
// Get the navigation menu
const navbarMenu = document.getElementById("mainNavbar");

// Get Bootstrap navbar collapse instance
const navbarCollapse =
    bootstrap.Collapse.getOrCreateInstance(navbarMenu, {
        toggle: false
    });

// Close the mobile navigation after clicking a link
navLinks.forEach(function(link) {

    link.addEventListener("click", function() {
        if (window.innerWidth < 992 &&
            navbarMenu.classList.contains("show")) {
            navbarCollapse.hide();
        }
    });
});


/* HIGHLIGHT ACTIVE NAVIGATION LINK */
// Get all sections connected to navigation
const sections = document.querySelectorAll(
    "#home, #about, #rooms, #contact");

// Highlight the correct navigation link
const sectionObserver = new IntersectionObserver(
    function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                navLinks.forEach(function(link) {
                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") ===
                        "#" + entry.target.id
                    ) {
                        link.classList.add("active");
                    }
                });
            }
        });

    },
    {
        rootMargin: "-20% 0px -65% 0px"
    }
);

// Observe all website sections
sections.forEach(function(section) {
    sectionObserver.observe(section);
});


/* BOOKING FORM VALIDATION  */
// Get the booking form
const bookingForm = document.getElementById("bookingForm");
// Get the success alert
const successAlert = document.getElementById("successAlert");
// Get check-in date input
const checkInDate = document.getElementById("checkIn");

// Set today's date as the minimum check-in date
const today = new Date();

const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

checkInDate.min = localToday;


// Listen for form submission
bookingForm.addEventListener("submit", function(event) {
    // Prevent the page from refreshing
    event.preventDefault();
    event.stopPropagation();

    // Add Bootstrap validation class
    bookingForm.classList.add("was-validated");

    // Check if all required fields are valid
    if (bookingForm.checkValidity()) {
        // Show success message
        successAlert.classList.remove("d-none");
        // Reset the form
        bookingForm.reset();
        // Remove validation styling
        bookingForm.classList.remove("was-validated");

// Scroll to the success message
        successAlert.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    } else {
        // Hide previous success message
        successAlert.classList.add("d-none");
    }
});