
document.addEventListener("DOMContentLoaded", function() {
    const toggleText = document.getElementById("toggle-text");
    const formTitle = document.getElementById("form-title");
    const actionBtn = document.getElementById("action-btn");

    let isSignUp = false;

    toggleText.addEventListener("click", function() {
        isSignUp = !isSignUp;
        if (isSignUp) {
            formTitle.textContent = "Sign Up";
            actionBtn.textContent = "Sign Up";
            toggleText.textContent = "Already have an account? Sign In";
        } else {
            formTitle.textContent = "Sign In";
            actionBtn.textContent = "Sign In";
            toggleText.textContent = "Don't have an account? Sign Up";
        }
    });

    actionBtn.addEventListener("click", function(e) {
        e.preventDefault();
        alert(isSignUp ? "Sign Up successful!" : "Sign In successful!");
        // Redirect to your main website after successful login
        window.location.href = "index.html"; // Replace with your homepage file
    });
});
