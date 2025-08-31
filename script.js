// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Header background on scroll
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });

    // Enquiry Form Handling
    const enquiryForm = document.getElementById('enquiryForm');
    
    enquiryForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(enquiryForm);
        const enquiryData = {
            name: formData.get('name'),
            contact: formData.get('contact'),
            email: formData.get('email'),
            address: formData.get('address'),
            coolers: formData.get('coolers'),
            message: formData.get('message')
        };

        // Validate required fields
        if (!enquiryData.name || !enquiryData.contact || !enquiryData.address) {
            showMessage('Please fill in all required fields.', 'error');
            return;
        }

        // Validate phone number (basic validation)
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (!phoneRegex.test(enquiryData.contact.replace(/\s/g, ''))) {
            showMessage('Please enter a valid contact number.', 'error');
            return;
        }

        // Validate email if provided
        if (enquiryData.email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(enquiryData.email)) {
                showMessage('Please enter a valid email address.', 'error');
                return;
            }
        }

        // Show loading state
        const submitButton = enquiryForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;

        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            // Create email content
            const emailContent = createEmailContent(enquiryData);
            
            // In a real application, you would send this to your server
            console.log('Enquiry Data:', enquiryData);
            console.log('Email Content:', emailContent);
            
            // Show success message
            showMessage('Thank you for your enquiry! We will get back to you soon.', 'success');
            
            // Reset form
            enquiryForm.reset();
            
            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            
            // Optional: Open email client with pre-filled content
            openEmailClient(emailContent);
            
        }, 1500);
    });

    // Form field animations
    const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loading');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.product-card, .feature, .contact-item').forEach(el => {
        observer.observe(el);
    });
});

// Function to show success/error messages
function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.success-message, .error-message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message element
    const messageElement = document.createElement('div');
    messageElement.className = type === 'success' ? 'success-message' : 'error-message';
    messageElement.textContent = message;
    messageElement.style.display = 'block';
    
    // Insert before form
    const form = document.getElementById('enquiryForm');
    form.parentNode.insertBefore(messageElement, form);
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        messageElement.style.opacity = '0';
        setTimeout(() => {
            messageElement.remove();
        }, 300);
    }, 5000);
}

// Function to create email content
function createEmailContent(data) {
    const subject = `New Enquiry from ${data.name} - Charmark Coolers`;
    
    let body = `Dear Charmark Team,\n\n`;
    body += `You have received a new enquiry with the following details:\n\n`;
    body += `Name: ${data.name}\n`;
    body += `Contact Number: ${data.contact}\n`;
    
    if (data.email) {
        body += `Email: ${data.email}\n`;
    }
    
    body += `Address: ${data.address}\n`;
    
    if (data.coolers) {
        body += `Number of Coolers: ${data.coolers}\n`;
    }
    
    if (data.message) {
        body += `\nAdditional Requirements:\n${data.message}\n`;
    }
    
    body += `\nPlease respond to this enquiry at your earliest convenience.\n\n`;
    body += `Best regards,\nCharmark Website`;
    
    return {
        subject: encodeURIComponent(subject),
        body: encodeURIComponent(body)
    };
}

// Function to open email client
function openEmailClient(emailContent) {
    const emailTo = 'info@charmark.com'; // Replace with actual email
    const mailtoLink = `mailto:${emailTo}?subject=${emailContent.subject}&body=${emailContent.body}`;
    
    // Try to open email client
    try {
        window.location.href = mailtoLink;
    } catch (error) {
        console.log('Could not open email client:', error);
    }
}

// Product card hover effects
document.addEventListener('DOMContentLoaded', function() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Scroll to top functionality
window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Show/hide scroll to top button (if you want to add one)
    if (scrollTop > 300) {
        document.body.classList.add('scrolled');
    } else {
        document.body.classList.remove('scrolled');
    }
});

// Form validation helpers
function validatePhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Real-time form validation
document.addEventListener('DOMContentLoaded', function() {
    const nameInput = document.getElementById('name');
    const contactInput = document.getElementById('contact');
    const emailInput = document.getElementById('email');
    const addressInput = document.getElementById('address');
    
    // Real-time validation for contact number
    contactInput.addEventListener('input', function() {
        const value = this.value.replace(/\s/g, '');
        if (value && !validatePhone(value)) {
            this.style.borderColor = '#ef4444';
        } else {
            this.style.borderColor = '#d1d5db';
        }
    });
    
    // Real-time validation for email
    emailInput.addEventListener('input', function() {
        const value = this.value;
        if (value && !validateEmail(value)) {
            this.style.borderColor = '#ef4444';
        } else {
            this.style.borderColor = '#d1d5db';
        }
    });
    
    // Required field validation
    [nameInput, contactInput, addressInput].forEach(input => {
        input.addEventListener('blur', function() {
            if (!this.value.trim()) {
                this.style.borderColor = '#ef4444';
            } else {
                this.style.borderColor = '#d1d5db';
            }
        });
    });
});

// Performance optimization - lazy loading for images (if you add real product images)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}
