// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            window.scrollTo({
                top: targetElement.offsetTop - 50,  // Offset for header
                behavior: 'smooth'
            });
        });
    });

    // Form validation and submission simulation
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        if (form.checkValidity()) {
            status.textContent = 'Message sent successfully!';
            status.style.color = 'green';
            form.reset();  // Clear form
        } else {
            status.textContent = 'Please fill out all fields.';
            status.style.color = 'red';
        }
        // In a real setup, use Fetch API to send data to a server (e.g., EmailJS)
    });
});