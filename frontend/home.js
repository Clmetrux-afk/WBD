// Home page JavaScript functionality
class HomePage {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.initializeAnimations();
    }

    initializeElements() {
        // Video elements
        this.videoContainer = document.querySelector('.video-placeholder');
        this.videoButton = document.querySelector('.video-placeholder button');
        
        // Navigation elements
        this.navbar = document.querySelector('.navbar');
        this.navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        
        // Smooth scroll elements
        this.scrollLinks = document.querySelectorAll('a[href^="#"]');
    }

    bindEvents() {
        // Video play functionality
        if (this.videoButton) {
            this.videoButton.addEventListener('click', () => this.playVideo());
        }

        // Smooth scrolling for anchor links
        this.scrollLinks.forEach(link => {
            link.addEventListener('click', (e) => this.handleSmoothScroll(e));
        });

        // Navbar scroll effect
        window.addEventListener('scroll', () => this.handleNavbarScroll());

        // Mobile menu close on link click
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMobileMenu());
        });
    }

    initializeAnimations() {
        // Add animation classes when elements come into view
        this.observeElements();
        
        // Initialize AOS-like animations
        this.initializeScrollAnimations();
    }

    playVideo() {
        // Video placeholder functionality
        if (this.videoContainer) {
            this.videoContainer.innerHTML = `
                <div class="video-content">
                    <div class="embed-responsive embed-responsive-16by9">
                        <iframe class="embed-responsive-item" 
                                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
                                frameborder="0" 
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                allowfullscreen>
                        </iframe>
                    </div>
                </div>
            `;
        }
    }

    handleSmoothScroll(e) {
        e.preventDefault();
        const targetId = e.currentTarget.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    handleNavbarScroll() {
        if (window.scrollY > 50) {
            this.navbar.classList.add('navbar-scrolled');
        } else {
            this.navbar.classList.remove('navbar-scrolled');
        }
    }

    closeMobileMenu() {
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse);
            bsCollapse.hide();
        }
    }

    observeElements() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        const animateElements = document.querySelectorAll('.step-card, .feature-card, .partner-logo-item');
        animateElements.forEach(el => observer.observe(el));
    }

    initializeScrollAnimations() {
        // Add CSS classes for animations
        const style = document.createElement('style');
        style.textContent = `
            .step-card, .feature-card, .partner-logo-item {
                opacity: 0;
                transform: translateY(30px);
                transition: all 0.6s ease-out;
            }
            
            .step-card.animate-in, .feature-card.animate-in, .partner-logo-item.animate-in {
                opacity: 1;
                transform: translateY(0);
            }
            
            .navbar-scrolled {
                background: rgba(255, 255, 255, 0.95) !important;
                backdrop-filter: blur(10px);
                box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1) !important;
            }
            
            .hero-section {
                padding-top: 80px;
            }
            
            .video-placeholder {
                background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
                border-radius: 15px;
                padding: 3rem;
                text-align: center;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
                transition: all 0.3s ease;
            }
            
            .video-placeholder:hover {
                transform: translateY(-5px);
                box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
            }
            
            .embed-responsive {
                position: relative;
                display: block;
                width: 100%;
                padding: 0;
                overflow: hidden;
            }
            
            .embed-responsive::before {
                display: block;
                content: "";
                padding-top: 56.25%;
            }
            
            .embed-responsive-item {
                position: absolute;
                top: 0;
                bottom: 0;
                left: 0;
                width: 100%;
                height: 100%;
                border: 0;
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize home page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new HomePage();
});

// Global function for video play (accessible from HTML)
function playVideo() {
    const homePage = new HomePage();
    homePage.playVideo();
}
