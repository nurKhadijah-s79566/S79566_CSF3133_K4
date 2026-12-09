
// 1. REGISTRATION FORM VALIDATION
const form = document.getElementById("membershipForm");
if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        let isValid = true;

        // Get input values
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


       // VALIDATE FULL NAME
const nameValue = name.value.trim();
const namePattern = /^[A-Za-zÀ-ÿ\s'-]+$/;
if (nameValue === "") {
    document.getElementById("nameError").textContent =
        "Please enter your full name.";
    name.classList.add("invalid");
    isValid = false;
} else if (!namePattern.test(nameValue)) {
    document.getElementById("nameError").textContent =
        "Name must contain letters only.";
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


       // VALIDATE PHONE NUMBER
const phoneValue = phone.value.trim();
// Remove spaces and hyphens
const cleanPhone = phoneValue.replace(/[\s-]/g, "");
// Allow Malaysian phone numbers with optional +60
const phonePattern = /^(?:\+?60|0)1[0-9]{8,9}$/;
if (phoneValue === "") {
    document.getElementById("phoneError").textContent =
        "Please enter your phone number.";
    phone.classList.add("invalid");
    isValid = false;
} else if (!phonePattern.test(cleanPhone)) {
    document.getElementById("phoneError").textContent =
        "Please enter a valid Malaysian phone number.";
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
