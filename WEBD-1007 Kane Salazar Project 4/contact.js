document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('form');

    // REGEX PATTERNS
    // Name: Letters and spaces only, 2-50 characters
    const nameRegex = /^[A-Za-z\s]{2,50}$/;
    
    // Email: Standard RFC 5322 official regex pattern
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const service = document.getElementById('service').value;

        // 1. Validate Name
        if (!nameRegex.test(fullName)) {
            alert('Invalid Name: Please use only letters (minimum 2 characters).');
            return;
        }

        // 2. Validate Email
        if (!emailRegex.test(email)) {
            alert('Invalid Email: Please enter a valid email address (e.g., name@domain.com).');
            return;
        }

        // 3. Validate Service Selection
        if (!service) {
            alert('Please select a Service Type.');
            return;
        }

        // If all Regex passes
        alert(`Success! Request for ${service} received for ${fullName}.`);
        contactForm.reset();
    });
});