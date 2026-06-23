// JavaScript for CV Website
// Student: Liang Haozhe
// Date: October 2025
// Course: TFB1063 WAIP Assignment

/**
 * Feature 1: Smooth Scrolling Navigation
 * This feature provides smooth scrolling when clicking navigation links
 * and adds a visual highlight effect to the target section
 */
document.addEventListener('DOMContentLoaded', function() {

    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                // Smooth scroll to the section
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Add temporary highlight effect
                const originalBackground = targetSection.style.backgroundColor;
                targetSection.style.transition = 'background-color 0.5s ease';
                targetSection.style.backgroundColor = '#e8f4f8';

                setTimeout(() => {
                    targetSection.style.backgroundColor = originalBackground;
                }, 1500);
            }
        });
    });

    console.log('✓ Feature 1: Smooth Scrolling - Loaded');
});

/**
 * Feature 2: Interactive Typing Effect
 * This creates an animated typing effect for the main title
 */
document.addEventListener('DOMContentLoaded', function() {
    const mainTitle = document.querySelector('.main-title');

    if (mainTitle) {
        const originalText = mainTitle.textContent;
        mainTitle.textContent = '';
        let charIndex = 0;

        // Typing animation function
        function typeWriter() {
            if (charIndex < originalText.length) {
                mainTitle.textContent += originalText.charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter, 150); // 150ms delay between characters
            } else {
                // Add blinking cursor effect after typing is done
                const cursor = document.createElement('span');
                cursor.textContent = '|';
                cursor.style.animation = 'blink 1s infinite';
                cursor.style.marginLeft = '5px';
                mainTitle.appendChild(cursor);

                // Add blinking animation
                const style = document.createElement('style');
                style.textContent = `
                    @keyframes blink {
                        0%, 50% { opacity: 1; }
                        51%, 100% { opacity: 0; }
                    }
                `;
                document.head.appendChild(style);
            }
        }

        // Start typing after a short delay
        setTimeout(typeWriter, 500);
    }

    console.log('✓ Feature 2: Typing Effect - Loaded');
});

/**
 * Feature 3: Skills Animation on Scroll (Bonus Feature)
 * Animates skill items when they come into view
 */
document.addEventListener('DOMContentLoaded', function() {
    const skillItems = document.querySelectorAll('#skills li');

    if (skillItems.length > 0) {
        // Create intersection observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Add fade-in animation
                    entry.target.style.opacity = '0';
                    entry.target.style.transform = 'translateX(-30px)';
                    entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';

                    // Trigger animation with delay based on index
                    const delay = Array.from(skillItems).indexOf(entry.target) * 150;
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateX(0)';
                    }, delay);

                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.2
        });

        // Observe all skill items
        skillItems.forEach(item => observer.observe(item));
    }

    console.log('✓ Feature 3: Skills Animation - Loaded');
});

/**
 * Feature 4: Form Validation (Bonus Feature)
 * Validates email format and provides user feedback
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Add validation to contact button
document.addEventListener('DOMContentLoaded', function() {
    const contactButton = document.querySelector('#contact button');

    if (contactButton) {
        // Replace the existing onclick with our custom function
        contactButton.onclick = function() {
            const emailElement = document.querySelector('.contact-info');
            if (emailElement) {
                const email = emailElement.textContent.trim();

                if (validateEmail(email)) {
                    alert('Thank you for visiting my CV! ✓\n\nEmail validated: ' + email + '\n\nFeel free to reach out!');
                } else {
                    alert('Contact information loaded successfully!\n\nThank you for your interest!');
                }
            } else {
                alert('Thank you for visiting my CV!');
            }
        };
    }

    console.log('✓ Feature 4: Form Validation - Loaded');
});

/**
 * Feature 5: Scroll Progress Indicator (Bonus Feature)
 * Shows a progress bar at the top of the page indicating scroll position
 */
document.addEventListener('DOMContentLoaded', function() {
    // Create progress bar element
    const progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress';
    progressBar.style.position = 'fixed';
    progressBar.style.top = '0';
    progressBar.style.left = '0';
    progressBar.style.width = '0%';
    progressBar.style.height = '4px';
    progressBar.style.backgroundColor = '#3498db';
    progressBar.style.zIndex = '9999';
    progressBar.style.transition = 'width 0.1s ease';
    document.body.appendChild(progressBar);

    // Update progress bar on scroll
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercent = (scrollTop / scrollHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });

    console.log('✓ Feature 5: Scroll Progress - Loaded');
});

/**
 * Feature 6: Interactive Project List (Bonus Feature)
 * Adds hover effects and click interactions to project items
 */
document.addEventListener('DOMContentLoaded', function() {
    const projectItems = document.querySelectorAll('#projects li');

    projectItems.forEach((item, index) => {
        // Add hover effect
        item.style.cursor = 'pointer';
        item.style.transition = 'all 0.3s ease';

        item.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#e8f4f8';
            this.style.paddingLeft = '2.5rem';
            this.style.borderRadius = '5px';
        });

        item.addEventListener('mouseleave', function() {
            this.style.backgroundColor = 'transparent';
            this.style.paddingLeft = '0';
        });

        // Add click interaction
        item.addEventListener('click', function() {
            const projectName = this.querySelector('b').textContent;
            alert('Project: ' + projectName + '\n\nClick to learn more about this project!\n\n(Project details would be displayed here)');
        });
    });

    console.log('✓ Feature 6: Interactive Projects - Loaded');
});

// Log that all scripts have loaded successfully
console.log('========================================');
console.log('CV Website JavaScript Loaded Successfully!');
console.log('All features are active and ready.');
console.log('========================================');
