function showSection(sectionId, element) {
    // Hide all content sections
    const contentSections = document.querySelectorAll('.account-section');
    contentSections.forEach(content => {
        content.classList.add('hidden');
    });

    // Remove active class from all nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active-nav-link');
    });

    // Show the selected content section
    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.remove('hidden');
    }

    // Add active class to the clicked nav link
    if (element) {
        element.classList.add('active-nav-link');
    }
}

// Show the profile section by default when the page loads
document.addEventListener('DOMContentLoaded', function() {
    const defaultActiveLink = document.querySelector('.nav-link');
    showSection('profile-section', defaultActiveLink);
});
