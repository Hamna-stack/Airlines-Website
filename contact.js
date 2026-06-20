// Contact Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize mobile menu
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav');
    
    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
        
        document.addEventListener('click', (event) => {
            if (!nav.contains(event.target) && !mobileMenuBtn.contains(event.target)) {
                nav.classList.remove('active');
            }
        });
    }
    
    // Set active navigation link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === 'contact.html') {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
    
    // Phone number click to call
    const phoneNumber = document.querySelector('.contact-number');
    if (phoneNumber) {
        phoneNumber.style.cursor = 'pointer';
        phoneNumber.addEventListener('click', function() {
            const number = this.textContent.trim();
            if (confirm(`Call ${number}?`)) {
                window.location.href = `tel:${number}`;
            }
        });
    }
    
    // Email click to compose
    const emailElements = document.querySelectorAll('.contact-email');
    emailElements.forEach(email => {
        email.style.cursor = 'pointer';
        email.addEventListener('click', function() {
            const emailAddress = this.textContent.trim();
            window.location.href = `mailto:${emailAddress}`;
        });
    });
});

function handleContactSubmit(event) {
    event.preventDefault();
    
    // Get form data
    const formData = {
        name: document.getElementById('contact-name').value,
        email: document.getElementById('contact-email').value,
        phone: document.getElementById('contact-phone').value,
        subject: document.getElementById('contact-subject').value,
        message: document.getElementById('contact-message').value,
        bookingReference: document.getElementById('booking-reference').value
    };
    
    // Validate form
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Simulate form submission
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Show success message
        alert(`Thank you, ${formData.name}!\n\nYour message has been sent successfully. We'll get back to you within 24 hours at ${formData.email}.`);
        
        // Reset form
        event.target.reset();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
}

// Map functionality (if integrated with Google Maps)
function initMap() {
    // This function would initialize Google Maps
    // For demo purposes, we'll just show a message
    console.log('Map initialization would go here');
}

// Copy email to clipboard
function copyEmail(email) {
    navigator.clipboard.writeText(email).then(() => {
        alert('Email address copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
}