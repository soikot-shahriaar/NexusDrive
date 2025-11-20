// NexusDrive - Interactive JavaScript for Premium EV Landing Page

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive features
    initColorCustomizer();
    initScrollAnimations();
    initSmoothScrolling();
    initVideoTestimonials();
    initPricingInteractions();
    initNavbarScroll();
    initWaitlistCounter();
});

// Color Customizer Functionality
function initColorCustomizer() {
    const colorOptions = document.querySelectorAll('.color-option');
    const carBody = document.querySelector('.car-body');
    const selectedColorText = document.getElementById('selectedColor');
    
    // Color mapping for different car colors
    const colorMap = {
        'midnight-black': {
            color: '#1a1a1a',
            name: 'Midnight Black',
            description: 'Premium finish with advanced paint technology'
        },
        'arctic-white': {
            color: '#ffffff',
            name: 'Arctic White',
            description: 'Crystal white with pearl finish'
        },
        'cyber-silver': {
            color: '#c0c0c0',
            name: 'Cyber Silver',
            description: 'Metallic silver with chrome accents'
        },
        'electric-blue': {
            color: '#00D1FF',
            name: 'Electric Blue',
            description: 'Vibrant cyan with electric glow effect'
        },
        'forest-green': {
            color: '#2d5016',
            name: 'Forest Green',
            description: 'Deep forest green with matte finish'
        },
        'crimson-red': {
            color: '#dc143c',
            name: 'Crimson Red',
            description: 'Bold red with metallic undertones'
        }
    };
    
    colorOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from all options
            colorOptions.forEach(opt => opt.classList.remove('active'));
            
            // Add active class to clicked option
            this.classList.add('active');
            
            // Get the color data
            const colorKey = this.getAttribute('data-color');
            const colorData = colorMap[colorKey];
            
            // Update car body color with smooth transition
            carBody.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
            carBody.style.background = colorData.color;
            
            // Update color name and description
            selectedColorText.textContent = colorData.name;
            
            // Add subtle animation to car model
            carBody.style.transform = 'scale(1.05)';
            setTimeout(() => {
                carBody.style.transform = 'scale(1)';
            }, 300);
            
            // Add glow effect for electric blue
            if (colorKey === 'electric-blue') {
                carBody.style.boxShadow = '0 0 30px rgba(0, 209, 255, 0.5)';
            } else {
                carBody.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
            }
        });
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Add animation classes to elements
    const animatedElements = document.querySelectorAll('.feature-card, .step-card, .testimonial-card, .pricing-card');
    animatedElements.forEach((el, index) => {
        el.classList.add('fade-in');
        el.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
    
    // Animate section titles
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach(title => {
        title.classList.add('fade-in');
        observer.observe(title);
    });
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const topBarHeight = document.querySelector('.top-bar').offsetHeight;
                const offsetTop = targetSection.offsetTop - headerHeight - topBarHeight - 20;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Video Testimonials Interaction
function initVideoTestimonials() {
    const videoPlaceholders = document.querySelectorAll('.video-placeholder');
    
    videoPlaceholders.forEach(placeholder => {
        placeholder.addEventListener('click', function() {
            // Create modal for video playback
            const modal = document.createElement('div');
            modal.className = 'video-modal';
            modal.innerHTML = `
                <div class="modal-overlay">
                    <div class="modal-content">
                        <button class="modal-close">&times;</button>
                        <div class="video-container">
                            <iframe src="https://player.vimeo.com/video/371433846?autoplay=1" 
                                    frameborder="0" allow="autoplay; fullscreen" allowfullscreen>
                            </iframe>
                        </div>
                    </div>
                </div>
            `;
            
            // Add modal styles
            const modalStyles = `
                <style>
                .video-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    z-index: 10000;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .modal-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.9);
                    backdrop-filter: blur(10px);
                }
                .modal-content {
                    position: relative;
                    max-width: 90vw;
                    max-height: 90vh;
                    background: #1E1E1E;
                    border-radius: 20px;
                    overflow: hidden;
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
                }
                .modal-close {
                    position: absolute;
                    top: 15px;
                    right: 15px;
                    background: rgba(0, 0, 0, 0.7);
                    border: none;
                    color: white;
                    font-size: 24px;
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    cursor: pointer;
                    z-index: 10001;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .video-container {
                    position: relative;
                    width: 100%;
                    height: 0;
                    padding-bottom: 56.25%;
                }
                .video-container iframe {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                }
                </style>
            `;
            
            document.head.insertAdjacentHTML('beforeend', modalStyles);
            document.body.appendChild(modal);
            
            // Close modal functionality
            const closeModal = () => {
                document.body.removeChild(modal);
            };
            
            modal.querySelector('.modal-close').addEventListener('click', closeModal);
            modal.querySelector('.modal-overlay').addEventListener('click', closeModal);
            
            // Close on escape key
            const handleEscape = (e) => {
                if (e.key === 'Escape') {
                    closeModal();
                    document.removeEventListener('keydown', handleEscape);
                }
            };
            document.addEventListener('keydown', handleEscape);
        });
    });
}

// Pricing Interactions
function initPricingInteractions() {
    const pricingCards = document.querySelectorAll('.pricing-card');
    
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('featured')) {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('featured')) {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
    });
    
    // Pricing button interactions
    const pricingButtons = document.querySelectorAll('.pricing-card .btn');
    pricingButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Add loading state
            const originalText = this.textContent;
            this.innerHTML = '<span class="loading"></span> Processing...';
            this.disabled = true;
            
            // Simulate processing
            setTimeout(() => {
                this.textContent = 'Redirecting to Waitlist...';
                setTimeout(() => {
                    // In a real application, this would redirect to the waitlist
                    alert('Redirecting to waitlist signup...');
                    this.textContent = originalText;
                    this.disabled = false;
                }, 1000);
            }, 1500);
        });
    });
}

// Navbar Scroll Effect
function initNavbarScroll() {
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.background = 'rgba(30, 30, 30, 0.98)';
            header.style.backdropFilter = 'blur(20px)';
        } else {
            header.style.background = 'rgba(30, 30, 30, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        }
        
        lastScrollTop = scrollTop;
    });
}

// Waitlist Counter Animation
function initWaitlistCounter() {
    const waitlistElement = document.querySelector('.waitlist-text .highlight');
    if (!waitlistElement) return;
    
    // Simulate dynamic waitlist updates
    const updateWaitlist = () => {
        const currentDays = parseInt(waitlistElement.textContent);
        const variation = Math.floor(Math.random() * 3) - 1; // -1, 0, or 1
        const newDays = Math.max(7, Math.min(21, currentDays + variation));
        
        if (newDays !== currentDays) {
            waitlistElement.style.transition = 'all 0.3s ease';
            waitlistElement.style.transform = 'scale(1.1)';
            waitlistElement.style.color = '#00D1FF';
            
            setTimeout(() => {
                waitlistElement.textContent = newDays;
                waitlistElement.style.transform = 'scale(1)';
                waitlistElement.style.color = '#00D1FF';
            }, 150);
        }
    };
    
    // Update waitlist every 30 seconds
    setInterval(updateWaitlist, 30000);
}

// Hero Video Controls
function initHeroVideo() {
    const heroVideo = document.querySelector('.hero-video video');
    if (!heroVideo) return;
    
    // Pause video when not in viewport
    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                heroVideo.play().catch(e => console.log('Video autoplay prevented'));
            } else {
                heroVideo.pause();
            }
        });
    }, { threshold: 0.5 });
    
    videoObserver.observe(heroVideo);
}

// Form Validation (for future contact forms)
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
        }
    });
    
    return isValid;
}

// Utility Functions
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

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Performance Optimization
const optimizedScrollHandler = throttle(() => {
    // Handle scroll events efficiently
    const scrollTop = window.pageYOffset;
    
    // Update progress indicator if exists
    const progressBar = document.querySelector('.scroll-progress');
    if (progressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    }
}, 16); // ~60fps

window.addEventListener('scroll', optimizedScrollHandler);

// Initialize hero video when DOM is ready
document.addEventListener('DOMContentLoaded', initHeroVideo);

// Add loading states for better UX
document.addEventListener('DOMContentLoaded', function() {
    // Add loading class to body initially
    document.body.classList.add('loading');
    
    // Remove loading class when everything is ready
    window.addEventListener('load', function() {
        document.body.classList.remove('loading');
        document.body.classList.add('loaded');
    });
});

// Error handling for video loading
document.addEventListener('DOMContentLoaded', function() {
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
        video.addEventListener('error', function() {
            console.log('Video failed to load, using fallback image');
            // You could replace with a fallback image here
        });
    });
});

// Accessibility improvements
document.addEventListener('DOMContentLoaded', function() {
    // Add keyboard navigation for color options
    const colorOptions = document.querySelectorAll('.color-option');
    colorOptions.forEach((option, index) => {
        option.setAttribute('tabindex', '0');
        option.setAttribute('role', 'button');
        option.setAttribute('aria-label', `Select ${option.querySelector('span').textContent} color`);
        
        option.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    // Add focus indicators
    const focusableElements = document.querySelectorAll('a, button, input, textarea, select, [tabindex]');
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #00D1FF';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
});
