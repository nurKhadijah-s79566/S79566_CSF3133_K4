
// 1. REGISTRATION FORM VALIDATION
const form = document.getElementById("membership-form");
if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        let isValid = true;

        // Get input elements
        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const phone = document.getElementById("phone");
        const activity = document.getElementById("activity");

        // Clear previous error messages
        document.querySelectorAll(".error").forEach(error => {
            error.textContent = "";
        });

        // Remove previous invalid styling
        document.querySelectorAll(".invalid").forEach(field => {
            field.classList.remove("invalid");
        });


        // 2. VALIDATE FULL NAME
        const nameValue = name.value.trim();

        // Only letters, spaces, hyphens and apostrophes
        const namePattern = /^[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[ '-][A-Za-zÀ-ÖØ-öø-ÿ]+)*$/;

        if (nameValue === "") {

            document.getElementById("nameError").textContent =
                "Please enter your full name.";

            name.classList.add("invalid");
            isValid = false;

        } else if (!namePattern.test(nameValue)) {

            document.getElementById("nameError").textContent =
                "Name must contain letters only. Numbers and invalid symbols are not allowed.";

            name.classList.add("invalid");
            isValid = false;
        }


        // 3. VALIDATE EMAIL ADDRESS
        const emailValue = email.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (emailValue === "") {

            document.getElementById("emailError").textContent =
                "Please enter your email address.";

            email.classList.add("invalid");
            isValid = false;

        } else if (!emailPattern.test(emailValue)) {

            document.getElementById("emailError").textContent =
                "Please enter a valid email address.";

            email.classList.add("invalid");
            isValid = false;
        }


        // 4. VALIDATE PHONE NUMBER
        const phoneValue = phone.value.trim();
        // Only allow Malaysian mobile numbers:
        // 0123456789 or +60123456789
        const phonePattern = /^(?:0|\+?60)1[0-9]{8,9}$/;

        if (phoneValue === "") {

            document.getElementById("phoneError").textContent =
                "Please enter your phone number.";

            phone.classList.add("invalid");
            isValid = false;

        } else if (!phonePattern.test(phoneValue)) {

            document.getElementById("phoneError").textContent =
                "Please enter a valid Malaysian phone number using digits only.";

            phone.classList.add("invalid");
            isValid = false;
        }


        // 5. VALIDATE ACTIVITY SELECTION
        if (activity && activity.value === "") {
            document.getElementById("activityError").textContent =
                "Please select an activity.";
            activity.classList.add("invalid");
            isValid = false;
        }

        // 6. REGISTRATION RESULT
        if (isValid) {
            alert(
                "Registration Successful!\n\n" +
                "Welcome to KampusFit Club, " + nameValue + "!"
            );
            // Reset form after successful registration
            form.reset();

        }
});

}