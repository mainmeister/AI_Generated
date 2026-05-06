"use strict";
document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            // Simple validation and feedback
            if (nameInput.value && emailInput.value) {
                alert(`Thank you, ${nameInput.value}! Your inquiry has been sent to Cozy Haven B&B. We will contact you at ${emailInput.value} soon.`);
                bookingForm.reset();
            }
            else {
                alert('Please fill in all required fields.');
            }
        });
    }
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('shadow');
            }
            else {
                navbar.classList.remove('shadow');
            }
        }
    });
});
