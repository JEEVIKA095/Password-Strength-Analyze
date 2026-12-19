
function checkPassword() {

    // Get the password entered by the user
    let password = document.getElementById("password").value;

    // Check password requirements
    let hasLength = password.length >= 8;
    let hasUppercase = /[A-Z]/.test(password);
    let hasLowercase = /[a-z]/.test(password);
    let hasNumber = /[0-9]/.test(password);
    let hasSpecial = /[^A-Za-z0-9]/.test(password);

    // Display requirement status
    updateRequirement("length", hasLength);
    updateRequirement("uppercase", hasUppercase);
    updateRequirement("lowercase", hasLowercase);
    updateRequirement("number", hasNumber);
    updateRequirement("special", hasSpecial);

    // Calculate password score
    let score = 0;

    if (hasLength) score++;
    if (hasUppercase) score++;
    if (hasLowercase) score++;
    if (hasNumber) score++;
    if (hasSpecial) score++;

    // Get result elements
    let strength = document.getElementById("strength");
    let bar = document.getElementById("strength-bar");
    let suggestions = document.getElementById("suggestions");

    // Determine password strength
    let level = "";
    let color = "";
    let width = "0%";

    if (password.length === 0) {

        level = "Not checked";
        color = "#ccc";
        width = "0%";

    } else if (score <= 2) {

        level = "Weak";
        color = "red";
        width = "25%";

    } else if (score === 3) {

        level = "Medium";
        color = "orange";
        width = "50%";

    } else if (score === 4) {

        level = "Strong";
        color = "#2196F3";
        width = "75%";

    } else {

        level = "Very Strong";
        color = "green";
        width = "100%";
    }

    // Display password strength
    strength.textContent = "Password strength: " + level;

    bar.style.width = width;
    bar.style.backgroundColor = color;

    // Generate suggestions
    let tips = [];

    if (!hasLength)
        tips.push("Use at least 8 characters.");

    if (!hasUppercase)
        tips.push("Add an uppercase letter.");

    if (!hasLowercase)
        tips.push("Add a lowercase letter.");

    if (!hasNumber)
        tips.push("Add a number.");

    if (!hasSpecial)
        tips.push("Add a special character.");

    if (password.length > 0 && tips.length === 0) {
        tips.push("Excellent! Your password meets all requirements.");
    }

    if (password.length === 0) {
        tips.push("Enter a password to get suggestions.");
    }

    suggestions.textContent = tips.join(" ");
}

// Update requirement status
function updateRequirement(id, condition) {

    let element = document.getElementById(id);

    if (condition) {
        element.classList.add("valid");
        element.textContent = "✓ " + element.textContent.replace(/^✓ /, "");
    } else {
        element.classList.remove("valid");
        element.textContent = element.textContent.replace(/^✓ /, "");
    }
}
