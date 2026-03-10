/* ================================================================
   ============ BRIGHT PATH - JAVASCRIPT ==============
   ================= Interactive Functionality ==================
   ================================================================ */

'use strict';

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeNavigation();
    initializeFAQ();
    initializeFormValidation();
    initializeScrollReveal();
    initializeSmoothScroll();
    initializeSliders(); // new slider setup

    // replace lucide icons after DOM is ready
    if (window.lucide) {
        lucide.replace();
    }
});

// ==================== NAVIGATION ====================

/**
 * Initialize navigation bar functionality
 * Handles hamburger menu toggle and navbar scroll effects
 */
function initializeNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    // Hamburger menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ==================== SMOOTH SCROLL ====================

/**
 * Enable smooth scrolling for anchor links
 * Handles navigation to different sections smoothly
 */
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if href is just "#"
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==================== FAQ ACCORDION ====================

/**
 * Initialize FAQ accordion functionality
 * Handle expand/collapse of FAQ items
 */
function initializeFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqId = this.getAttribute('data-faq');
            const faqAnswer = document.getElementById(`faq-${faqId}`);

            // Close all other FAQs
            document.querySelectorAll('.faq-answer').forEach(answer => {
                if (answer.id !== `faq-${faqId}`) {
                    answer.classList.remove('active');
                }
            });

            document.querySelectorAll('.faq-question').forEach(q => {
                if (q !== this) {
                    q.classList.remove('active');
                }
            });

            // Toggle current FAQ
            this.classList.toggle('active');
            faqAnswer.classList.toggle('active');
        });
    });
}

// ==================== FORM VALIDATION ====================

/**
 * Initialize form validation and submission
 * Validates input fields and handles form submission
 */
function initializeFormValidation() {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);

        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', function() {
                // Clear error on input
                if (this.value.trim()) {
                    clearFieldError(this);
                }
            });
        });
    }
}

/**
 * Validate individual form field
 * @param {Event} e - Input or blur event
 */
function validateField(e) {
    const field = e.target;
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';

    switch (fieldName) {
        case 'name':
            if (!field.value.trim()) {
                isValid = false;
                errorMessage = 'Full name is required';
            } else if (field.value.trim().length < 3) {
                isValid = false;
                errorMessage = 'Name must be at least 3 characters';
            }
            break;

        case 'email':
            if (!field.value.trim()) {
                isValid = false;
                errorMessage = 'Email is required';
            } else if (!isValidEmail(field.value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email';
            }
            break;

        case 'message':
            if (!field.value.trim()) {
                isValid = false;
                errorMessage = 'Message is required';
            } else if (field.value.trim().length < 10) {
                isValid = false;
                errorMessage = 'Message must be at least 10 characters';
            }
            break;
    }

    if (!isValid) {
        showFieldError(field, errorMessage);
    } else {
        clearFieldError(field);
    }

    return isValid;
}

/**
 * Show error message for a form field
 * @param {Element} field - Form input element
 * @param {string} message - Error message to display
 */
function showFieldError(field, message) {
    const errorElement = document.getElementById(`${field.name}Error`);
    if (errorElement) {
        errorElement.textContent = message;
        field.style.borderColor = '#ef4444';
    }
}

/**
 * Clear error message for a form field
 * @param {Element} field - Form input element
 */
function clearFieldError(field) {
    const errorElement = document.getElementById(`${field.name}Error`);
    if (errorElement) {
        errorElement.textContent = '';
        field.style.borderColor = '';
    }
}

/**
 * Validate email format
 * @param {string} email - Email address to validate
 * @returns {boolean} - True if valid, false otherwise
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Handle form submission
 * @param {Event} e - Form submit event
 */
function handleFormSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const nameInput = form.querySelector('input[name="name"]');
    const emailInput = form.querySelector('input[name="email"]');
    const messageInput = form.querySelector('textarea[name="message"]');
    const formMessage = document.getElementById('formMessage');

    // Reset message
    formMessage.textContent = '';
    formMessage.className = '';

    // Validate all fields
    const isNameValid = validateField({ target: nameInput });
    const isEmailValid = validateField({ target: emailInput });
    const isMessageValid = validateField({ target: messageInput });

    if (!isNameValid || !isEmailValid || !isMessageValid) {
        displayFormMessage('Please fill in all required fields correctly', 'error');
        return;
    }

    // Simulate form submission (in real scenario, send to server)
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';

    // Simulate API call
    setTimeout(() => {
        // Success response
        displayFormMessage(
            '✓ Message sent successfully! We\'ll get back to you soon.',
            'success'
        );

        // Reset form
        form.reset();
        
        // Reset button
        submitButton.disabled = false;
        submitButton.textContent = originalText;

        // Clear message after 5 seconds
        setTimeout(() => {
            formMessage.textContent = '';
            formMessage.className = '';
        }, 5000);

    }, 1500); // Simulate network delay
}

/**
 * Display form submission message
 * @param {string} message - Message text
 * @param {string} type - Message type ('success' or 'error')
 */
function displayFormMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    formMessage.textContent = message;
    formMessage.className = type;
}

// ==================== SCROLL REVEAL SYSTEM ====================

/**
 * Initialize scroll reveal animations using IntersectionObserver
 * Ensures elements are visible by default and animated on scroll
 * This is the main fix for the visibility bug
 */
function initializeScrollReveal() {
    // Configuration for IntersectionObserver
    const observerOptions = {
        threshold: 0.15,          // Trigger when 15% of element is visible
        rootMargin: '0px 0px -100px 0px'  // Trigger 100px before bottom
    };

    // Create observer with callback function
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Add show class when element enters viewport
                entry.target.classList.remove('hidden');
                entry.target.classList.add('show');
                
                // Animate stat numbers if this is a stat card
                if (entry.target.classList.contains('stat-card')) {
                    animateStatNumber(entry.target);
                }
                
                // Stop observing this element to improve performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections - they start visible, animate on scroll
    const sections = document.querySelectorAll(
        'section'
    );
    sections.forEach(section => {
        section.classList.add('scroll-reveal', 'hidden');
        observer.observe(section);
    });

    // Observe cards and elements for staggered animations
    const cards = document.querySelectorAll(
        '.feature-card, .requirement-card, .about-card, .info-card, .faq-item, .terms-section, .stat-card, .mission-card, .highlight-item'
    );
    cards.forEach((card, index) => {
        card.classList.add('scroll-reveal', 'hidden');
        observer.observe(card);
    });
}

// ==================== STAT ANIMATION ====================

/**
 * Animate stat numbers when they come into view
 * @param {Element} statCard - The stat card element
 */
function animateStatNumber(statCard) {
    const numberElement = statCard.querySelector('.stat-number');
    if (!numberElement) return;

    const text = numberElement.textContent.trim();
    const match = text.match(/^([\d.]+)/);
    if (!match) return;

    const finalNumber = parseFloat(match[1]);
    const isPercentage = text.includes('%');
    const isPlus = text.includes('+');
    let currentNumber = 0;
    const duration = 1500; // milliseconds
    const startTime = Date.now();

    function update() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easeOut = 1 - Math.pow(1 - progress, 3);
        currentNumber = finalNumber * easeOut;
        
        // Format the number
        let displayValue;
        if (finalNumber >= 100) {
            displayValue = Math.floor(currentNumber);
        } else {
            displayValue = currentNumber.toFixed(0);
        }

        // Update text with proper formatting
        let result = displayValue.toString();
        if (isPercentage) result += '%';
        if (isPlus) result += '+';

        numberElement.textContent = result;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    update();
}

// ==================== SLIDER / CAROUSEL ====================

/**
 * Initialize enhanced horizontal slider with smooth animations, drag/swipe, and progress indicators
 * @param {string} wrapperSel - selector for the slider container
 * @param {string} contentSel - selector for the scrollable content inside the wrapper
 */
function initHorizontalSlider(wrapperSel, contentSel) {
    const wrapper = document.querySelector(wrapperSel);
    if (!wrapper) return;

    const content = wrapper.querySelector(contentSel);
    const prevBtn = wrapper.querySelector('.prev');
    const nextBtn = wrapper.querySelector('.next');
    const progressContainer = wrapper.querySelector('.slider-progress');

    if (!content || !prevBtn || !nextBtn) return;

    // Helper: Calculate scroll step (one card width + gap)
    const scrollStep = () => {
        const child = content.children[0];
        return child ? child.getBoundingClientRect().width + parseFloat(getComputedStyle(content).gap || 0) : wrapper.clientWidth;
    };

    // Helper: Initialize progress indicators
    const initializeProgress = () => {
        if (!progressContainer) return;
        const cardCount = content.children.length;
        progressContainer.innerHTML = '';
        
        for (let i = 0; i < cardCount; i++) {
            const dot = document.createElement('div');
            dot.className = 'progress-dot';
            if (i === 0) dot.classList.add('active');
            dot.setAttribute('data-index', i);
            dot.addEventListener('click', () => {
                content.scrollTo({
                    left: i * scrollStep(),
                    behavior: 'smooth'
                });
            });
            progressContainer.appendChild(dot);
        }
    };

    // Helper: Update navigation state and progress dots
    const updateState = () => {
        const scrollLeft = content.scrollLeft;
        const currentIndex = Math.round(scrollLeft / scrollStep());
        
        // Update button visibility
        if (scrollLeft <= 0) {
            prevBtn.style.opacity = '0.5';
            prevBtn.disabled = true;
        } else {
            prevBtn.style.opacity = '';
            prevBtn.disabled = false;
        }
        if (scrollLeft + content.clientWidth >= content.scrollWidth - 1) {
            nextBtn.style.opacity = '0.5';
            nextBtn.disabled = true;
        } else {
            nextBtn.style.opacity = '';
            nextBtn.disabled = false;
        }

        // Update progress dots
        if (progressContainer) {
            document.querySelectorAll(`${wrapperSel} .progress-dot`).forEach((dot, idx) => {
                if (idx === currentIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }
    };

    // Initialize progress dots
    initializeProgress();
    updateState();

    // Button click handlers with smooth scroll
    prevBtn.addEventListener('click', () => {
        content.scrollBy({ left: -scrollStep(), behavior: 'smooth' });
    });
    nextBtn.addEventListener('click', () => {
        content.scrollBy({ left: scrollStep(), behavior: 'smooth' });
    });

    // Keyboard navigation (arrow keys)
    document.addEventListener('keydown', (e) => {
        // Only if slider is in viewport
        const rect = content.getBoundingClientRect();
        if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                prevBtn.click();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                nextBtn.click();
            }
        }
    });

    // Update on scroll
    content.addEventListener('scroll', debounce(updateState, 50));

    // Enhanced drag/swipe with momentum
    let isDown = false;
    let startX = 0;
    let scrollStart = 0;
    let lastX = 0;
    let lastTime = 0;
    let velocity = 0;
    let momentum;

    content.addEventListener('mousedown', (e) => {
        cancelAnimationFrame(momentum);
        isDown = true;
        content.classList.add('dragging');
        content.style.scrollBehavior = 'auto';
        startX = e.pageX;
        scrollStart = content.scrollLeft;
        lastX = startX;
        lastTime = Date.now();
    });

    content.addEventListener('mouseleave', () => {
        if (isDown) {
            isDown = false;
            content.classList.remove('dragging');
            applyMomentum();
        }
    });

    content.addEventListener('mouseup', () => {
        if (isDown) {
            isDown = false;
            content.classList.remove('dragging');
            applyMomentum();
        }
    });

    content.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        
        const x = e.pageX;
        const now = Date.now();
        const dt = now - lastTime;
        
        if (dt > 0) {
            velocity = (lastX - x) / dt;
        }
        
        const walk = x - startX;
        content.scrollLeft = scrollStart + walk;
        
        lastX = x;
        lastTime = now;
    });

    // Touch events with momentum
    content.addEventListener('touchstart', (e) => {
        cancelAnimationFrame(momentum);
        isDown = true;
        content.style.scrollBehavior = 'auto';
        startX = e.touches[0].pageX;
        scrollStart = content.scrollLeft;
        lastX = startX;
        lastTime = Date.now();
    });

    content.addEventListener('touchend', () => {
        if (isDown) {
            isDown = false;
            applyMomentum();
        }
    });

    content.addEventListener('touchmove', (e) => {
        if (!isDown) return;
        
        const x = e.touches[0].pageX;
        const now = Date.now();
        const dt = now - lastTime;
        
        if (dt > 0) {
            velocity = (lastX - x) / dt;
        }
        
        const walk = x - startX;
        content.scrollLeft = scrollStart + walk;
        
        lastX = x;
        lastTime = now;
    });

    // Apply momentum-based scrolling
    function applyMomentum() {
        const friction = 0.92;
        let position = content.scrollLeft;
        const maxScroll = content.scrollWidth - content.clientWidth;

        function animate() {
            velocity *= friction;
            
            if (Math.abs(velocity) > 0.5 && position < maxScroll && position > 0) {
                position -= velocity * 15;
                position = Math.max(0, Math.min(position, maxScroll));
                content.scrollLeft = position;
                momentum = requestAnimationFrame(animate);
            } else {
                content.style.scrollBehavior = '';
                updateState();
            }
        }

        if (Math.abs(velocity) > 0.5) {
            momentum = requestAnimationFrame(animate);
        }
    }
}

/**
 * Wrapper that initializes all defined sliders on page
 */
function initializeSliders() {
    // requirements slider uses .requirements-grid
    initHorizontalSlider('#requirements .requirements-slider', '.requirements-grid');
    // terms slider uses .terms-content
    initHorizontalSlider('#terms .terms-slider', '.terms-content');
}

// ==================== UTILITY FUNCTIONS ====================

/**
 * Debounce function for optimizing event handlers
 * @param {Function} func - Function to debounce
 * @param {number} wait - Delay in milliseconds
 * @returns {Function} - Debounced function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ==================== INITIALIZATION COMPLETE ====================

console.log('%c✓ Bright Path - Assessment and Training Center loaded', 'color: #1e3a8a; font-weight: bold; font-size: 12px;');
