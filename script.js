// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            if (!mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
            }

            // Update active link
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
        }
    });
});

// Update active link on scroll
window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;

    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });

    // Show/hide back to top button
    const backToTopButton = document.getElementById('back-to-top');
    if (scrollPosition > 300) {
        backToTopButton.classList.remove('hidden');
    } else {
        backToTopButton.classList.add('hidden');
    }
});

// Back to top button
document.getElementById('back-to-top').addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Animate skill bars on scroll
const animateSkillBars = () => {
    const skillBars = document.querySelectorAll('.skill-progress');
    const skillsSection = document.getElementById('skills');
    const skillsSectionTop = skillsSection.offsetTop;
    const windowHeight = window.innerHeight;

    if (window.scrollY > skillsSectionTop - windowHeight + 200) {
        skillBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
        });

        // Remove event listener after animation
        window.removeEventListener('scroll', animateSkillBars);
    }
};

window.addEventListener('scroll', animateSkillBars); 

// Form handling functionality
const contactForm = document.querySelector('#contact form');
const formInputs = contactForm.querySelectorAll('input, textarea');

// Form validation and submission
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        subject: document.getElementById('subject').value.trim(),
        message: document.getElementById('message').value.trim()
    };
    
    // Validate form
    if (!validateForm(formData)) {
        return;
    }
    
    // Show loading state
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.innerHTML;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitButton.disabled = true;
    
    // Simulate form submission (replace with actual backend integration)
    setTimeout(() => {
        // Reset form
        contactForm.reset();
        
        // Show success notification
        showNotification('Message sent successfully! I will get back to you soon.', 'success');
        
        // Reset button
        submitButton.innerHTML = originalButtonText;
        submitButton.disabled = false;
        
    }, 2000);
});

// Form validation function
function validateForm(data) {
    const errors = [];
    
    // Name validation
    if (!data.name) {
        errors.push('Name is required');
        highlightError('name');
    } else if (data.name.length < 2) {
        errors.push('Name must be at least 2 characters long');
        highlightError('name');
    } else {
        removeError('name');
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email) {
        errors.push('Email is required');
        highlightError('email');
    } else if (!emailRegex.test(data.email)) {
        errors.push('Please enter a valid email address');
        highlightError('email');
    } else {
        removeError('email');
    }
    
    // Subject validation
    if (!data.subject) {
        errors.push('Subject is required');
        highlightError('subject');
    } else if (data.subject.length < 5) {
        errors.push('Subject must be at least 5 characters long');
        highlightError('subject');
    } else {
        removeError('subject');
    }
    
    // Message validation
    if (!data.message) {
        errors.push('Message is required');
        highlightError('message');
    } else if (data.message.length < 10) {
        errors.push('Message must be at least 10 characters long');
        highlightError('message');
    } else {
        removeError('message');
    }
    
    // Show errors if any
    if (errors.length > 0) {
        showNotification(errors.join('<br>'), 'error');
        return false;
    }
    
    return true;
}

// Highlight error field
function highlightError(fieldId) {
    const field = document.getElementById(fieldId);
    field.classList.add('border-red-500');
    field.classList.remove('border-slate-600');
}

// Remove error highlighting
function removeError(fieldId) {
    const field = document.getElementById(fieldId);
    field.classList.remove('border-red-500');
    field.classList.add('border-slate-600');
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification fixed top-20 right-6 z-50 p-4 rounded-lg shadow-lg max-w-sm transform transition-all duration-300 translate-x-full`;
    
    // Set notification styles based on type
    if (type === 'success') {
        notification.classList.add('bg-green-600', 'text-white');
        notification.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-check-circle mr-3"></i>
                <div>${message}</div>
            </div>
        `;
    } else if (type === 'error') {
        notification.classList.add('bg-red-600', 'text-white');
        notification.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-exclamation-circle mr-3"></i>
                <div>${message}</div>
            </div>
        `;
    } else {
        notification.classList.add('bg-blue-600', 'text-white');
        notification.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-info-circle mr-3"></i>
                <div>${message}</div>
            </div>
        `;
    }
    
    // Add close button
    const closeButton = document.createElement('button');
    closeButton.innerHTML = '<i class="fas fa-times"></i>';
    closeButton.className = 'ml-3 text-white hover:text-gray-200';
    closeButton.onclick = () => removeNotification(notification);
    notification.querySelector('div').appendChild(closeButton);
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        removeNotification(notification);
    }, 5000);
}

// Remove notification
function removeNotification(notification) {
    notification.classList.add('translate-x-full');
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// Real-time form validation
formInputs.forEach(input => {
    input.addEventListener('blur', function() {
        const fieldId = this.id;
        const value = this.value.trim();
        
        // Validate on blur
        if (fieldId === 'name') {
            if (!value) {
                highlightError(fieldId);
            } else if (value.length < 2) {
                highlightError(fieldId);
            } else {
                removeError(fieldId);
            }
        } else if (fieldId === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!value) {
                highlightError(fieldId);
            } else if (!emailRegex.test(value)) {
                highlightError(fieldId);
            } else {
                removeError(fieldId);
            }
        } else if (fieldId === 'subject') {
            if (!value) {
                highlightError(fieldId);
            } else if (value.length < 5) {
                highlightError(fieldId);
            } else {
                removeError(fieldId);
            }
        } else if (fieldId === 'message') {
            if (!value) {
                highlightError(fieldId);
            } else if (value.length < 10) {
                highlightError(fieldId);
            } else {
                removeError(fieldId);
            }
        }
    });
    
    // Remove error highlighting on input
    input.addEventListener('input', function() {
        removeError(this.id);
    });
}); 