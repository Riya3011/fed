document.getElementById("registrationForm").addEventListener("submit", function(event) {

    event.preventDefault();  // Prevent form submission

    // Fetch values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let mobile = document.getElementById("mobile").value.trim();

    // Error elements
    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let passwordError = document.getElementById("passwordError");
    let mobileError = document.getElementById("mobileError");
    let successMessage = document.getElementById("successMessage");

    // Clear previous messages
    nameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    mobileError.textContent = "";
    successMessage.textContent = "";

    let isValid = true;

    // Name validation
    if (name === "") {
        nameError.textContent = "Name must not be empty";
        isValid = false;
    }

    // Email validation (simple pattern)
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (email === "") {
        emailError.textContent = "Email must not be empty";
        isValid = false;
    } else if (!email.match(emailPattern)) {
        emailError.textContent = "Enter valid email address";
        isValid = false;
    }

    // Password validation
    if (password.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters";
        isValid = false;
    }

    // Mobile validation
    if (isNaN(mobile) || mobile.length !== 10) {
        mobileError.textContent = "Enter valid 10-digit mobile number";
        isValid = false;
    }

    // If all validations pass
    if (isValid) {
        successMessage.textContent = "Form submitted successfully!";
    }

});
