document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('bookingForm') as HTMLFormElement;

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e: Event) => {
            e.preventDefault();
            
            const nameInput = document.getElementById('name') as HTMLInputElement;
            const emailInput = document.getElementById('email') as HTMLInputElement;
            const messageInput = document.getElementById('message') as HTMLTextAreaElement;

            // Simple validation and feedback
            if (nameInput.value && emailInput.value) {
                alert(`Thank you, ${nameInput.value}! Your inquiry has been sent to Cozy Haven B&B. We will contact you at ${emailInput.value} soon.`);
                bookingForm.reset();
            } else {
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
            } else {
                navbar.classList.remove('shadow');
            }
        }
    });
});
