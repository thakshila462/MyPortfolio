document.addEventListener("DOMContentLoaded", function() {
    // Initialize EmailJS
    emailjs.init("hH4wFf-UwHcHk8UkF");

    const form = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    form.addEventListener('submit', function(e){
        e.preventDefault(); // Prevent page reload

        emailjs.sendForm('service_kkgpks4', 'template_fl5kpfd', this)
        .then(() => {
            formMessage.style.color = '#00b894';
            formMessage.textContent = ' Message sent successfully!';
            form.reset();
        }, (error) => {
            formMessage.style.color = '#d63031';
            formMessage.textContent = ' Message failed to send. Please try again.';
            console.error('EmailJS Error:', error);
        });
    });
});

