document.addEventListener('DOMContentLoaded', () => {
    

    // Hero Slider Animation
    const slides = document.querySelectorAll('.hero-slider .slide');
    const dots = document.querySelectorAll('.dot');
    
    if (slides.length > 0) {
        let currentSlide = 0;
        let slideInterval;
        
        function showSlide(index) {
            slides[currentSlide].classList.remove('active');
            dots[currentSlide].classList.remove('active');
            
            currentSlide = index;
            
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        }
        
        function nextSlide() {
            let next = (currentSlide + 1) % slides.length;
            showSlide(next);
        }
        
        function startSlider() {
            slideInterval = setInterval(nextSlide, 7000); // 7 seconds for luxury feel
        }
        
        function resetSlider() {
            clearInterval(slideInterval);
            startSlider();
        }
        
        // Dot clicks
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
                resetSlider();
            });
        });
        
        startSlider();
    }

    // Header Scroll Effect
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navList = document.querySelector('.nav-list');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navList.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking outside (on the homepage/body)
    const closeMobileMenu = (e) => {
        if (navList && navList.classList.contains('active') && hamburger) {
            if (!navList.contains(e.target) && !hamburger.contains(e.target)) {
                hamburger.classList.remove('active');
                navList.classList.remove('active');
            }
        }
    };
    
    document.addEventListener('click', closeMobileMenu);
    document.addEventListener('touchstart', closeMobileMenu, {passive: true});

    // Close mobile menu when a link is clicked (always close for non-dropdown links)
    const navLinks = document.querySelectorAll('.nav-list a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const isDropdownToggle = link.parentElement.classList.contains('dropdown');
            
            if (isDropdownToggle && window.innerWidth <= 992) {
                // Only toggle dropdown, don't close menu
                e.preventDefault();
                link.parentElement.classList.toggle('active');
            } else {
                // Always close the mobile menu for any regular link
                hamburger.classList.remove('active');
                navList.classList.remove('active');
            }
        });
    });

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                
                // Active link update
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');

                // Scroll to target taking header height into account
                const headerHeight = header.offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Premium Scroll Reveal Animation using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-full');
    
    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Once revealed, we don't need to observe it anymore
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    }

    // --- Cart Functionality ---
    
    // Initialize or get cart from localStorage
    function getCart() {
        return JSON.parse(localStorage.getItem('KCOZM_cart')) || [];
    }
    
    // Save cart to localStorage
    function saveCart(cart) {
        localStorage.setItem('KCOZM_cart', JSON.stringify(cart));
    }
    
    // Update all cart badges on the page
    window.updateCartBadges = function() {
        const cart = getCart();
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        document.querySelectorAll('.cart-count').forEach(badge => {
            badge.textContent = totalItems;
            // Add a small pop animation class
            badge.classList.add('pop');
            setTimeout(() => badge.classList.remove('pop'), 300);
            
            // Show/hide based on count
            if (totalItems > 0) badge.style.display = 'flex';
            else badge.style.display = 'none';
        });
    }

    // Add item to cart
    window.addToCart = function(product) {
        const cart = getCart();
        const existingItemIndex = cart.findIndex(item => item.id === product.id);
        
        if (existingItemIndex > -1) {
            cart[existingItemIndex].quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        
        saveCart(cart);
        updateCartBadges();
        
        // Show a small visual feedback toast instead of alert if possible, or simple alert
        alert(product.name + " added to cart!");
    };

    // Attach click events to all "Add to Cart" buttons on products page
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const product = {
                id: btn.getAttribute('data-id'),
                name: btn.getAttribute('data-name'),
                price: parseFloat(btn.getAttribute('data-price')),
                image: btn.getAttribute('data-image')
            };
            window.addToCart(product);
        });
    });

    // --- GLOBAL DYNAMIC EFFECTS ---

    // 1. Scroll Progress Bar
    const progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress';
    document.body.prepend(progressBar);
    window.addEventListener('scroll', () => {
        const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
        progressBar.style.width = pct + '%';
    });

    // 2. Cursor Glow (desktop)
    if (window.matchMedia('(pointer:fine)').matches) {
        const glow = document.createElement('div');
        glow.id = 'cursor-glow';
        document.body.appendChild(glow);
        document.addEventListener('mousemove', e => {
            glow.style.left = e.clientX + 'px';
            glow.style.top  = e.clientY + 'px';
        });
    }

    // 3. Floating Gold Particles
    (function() {
        const canvas = document.createElement('canvas');
        canvas.className = 'particle-canvas';
        document.body.appendChild(canvas);
        const ctx = canvas.getContext('2d');
        let W, H, particles = [];
        function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
        resize(); window.addEventListener('resize', resize);
        function Particle() {
            this.x = Math.random() * W;
            this.y = Math.random() * H + H;
            this.r = Math.random() * 2 + 0.5;
            this.s = Math.random() * 0.4 + 0.2;
            this.o = Math.random() * 0.4 + 0.1;
            this.dx = (Math.random() - 0.5) * 0.3;
        }
        for (let i = 0; i < 55; i++) particles.push(new Particle());
        function draw() {
            ctx.clearRect(0, 0, W, H);
            particles.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(197,160,89,${p.o})`;
                ctx.fill();
                p.y -= p.s; p.x += p.dx;
                if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
            });
            requestAnimationFrame(draw);
        }
        draw();
    })();

    // 4. Animated Stat Counters
    const statNums = document.querySelectorAll('.stat-number');
    const counted = new WeakSet();
    const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting || counted.has(entry.target)) return;
            const el = entry.target;
            counted.add(el);
            const text = el.textContent.trim();
            const target = text.replace(/[^0-9.]/g,'');
            const suffix = text.replace(/[0-9.]/g,'');
            const num = parseFloat(target);
            if (isNaN(num)) return;
            let start = 0, dur = 1800;
            const startTime = performance.now();
            function update(now) {
                const t = Math.min((now - startTime) / dur, 1);
                const ease = t < 0.5 ? 2*t*t : -1+(4-2*t)*t;
                el.textContent = (num >= 100 ? Math.round(ease * num) : (ease * num).toFixed(num % 1 ? 1 : 0)) + suffix;
                if (t < 1) requestAnimationFrame(update);
            }
            requestAnimationFrame(update);
        });
    }, { threshold: 0.5 });
    statNums.forEach(el => obs.observe(el));

    // 5. Card 3D tilt
    document.querySelectorAll('.service-card, .founder-card, .home-product-card, .product-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
            const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -10;
            card.style.transform = `perspective(800px) rotateX(${y}deg) rotateY(${x}deg) translateY(-5px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // 6. Global section shimmer
    document.querySelectorAll('section').forEach(s => s.classList.add('section-shimmer'));

    // 7. Video Slider (About Page)
    const videoTrack = document.getElementById('video-track');
    const videoDots = document.querySelectorAll('.video-dot');
    let currentVideoSlide = 0;
    let videoInterval;

    function updateVideoSlide(index) {
        if (!videoTrack) return;
        const slideWidth = videoTrack.children[0].offsetWidth;
        videoTrack.style.transform = `translateX(-${index * slideWidth}px)`;
        
        // Update dots
        videoDots.forEach((d, i) => {
            if (i === index) d.classList.add('active');
            else d.classList.remove('active');
        });
        currentVideoSlide = index;
    }

    function startVideoAutoPlay() {
        videoInterval = setInterval(() => {
            let next = (currentVideoSlide + 1) % videoDots.length;
            updateVideoSlide(next);
        }, 5000); // 5 seconds
    }

    if (videoTrack && videoDots.length > 0) {
        startVideoAutoPlay();

        videoDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                clearInterval(videoInterval); // Stop current auto-play
                updateVideoSlide(index);
                startVideoAutoPlay(); // Restart auto-play timer
            });
        });
        
        // Handle window resize to keep slider position correct
        window.addEventListener('resize', () => {
            updateVideoSlide(currentVideoSlide);
        });
    }

    // Initialize Hero Sliders if present
    const servicesHeroSlider = document.getElementById('services-hero-slider');
    if (servicesHeroSlider) {
        initHeroSlider(servicesHeroSlider);
    }

    const ladiesHeroSlider = document.getElementById('ladies-hero-slider');
    if (ladiesHeroSlider) {
        initHeroSlider(ladiesHeroSlider);
    }

    const gentsHeroSlider = document.getElementById('gents-hero-slider');
    if (gentsHeroSlider) {
        initHeroSlider(gentsHeroSlider);
    }

    // --- Universal Inquiry Modal Logic ---
    const inquiryModal = document.getElementById('inquiryModal');
    const closeBtn = document.getElementById('closeInquiry');
    const inquiryForm = document.getElementById('mainInquiryForm');
    const feedbackArea = document.getElementById('formFeedback');
    const interestSelect = document.getElementById('inquiryInterest');

    window.openInquiry = (interest = 'General') => {
        if (inquiryModal) {
            inquiryModal.classList.add('active');
            if (interestSelect) interestSelect.value = interest;
            document.body.style.overflow = 'hidden'; // Prevent scroll
        }
    };

    if (closeBtn) {
        closeBtn.onclick = () => {
            inquiryModal.classList.remove('active');
            document.body.style.overflow = '';
            // Reset form if feedback was shown
            setTimeout(() => {
                if (inquiryForm) inquiryForm.style.display = 'block';
                if (feedbackArea) feedbackArea.style.display = 'none';
            }, 500);
        };
    }

    // Modal background click to close
    window.onclick = (e) => {
        if (e.target == inquiryModal) {
            if(closeBtn) closeBtn.onclick();
        }
    };

    // Form Submission
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = inquiryForm.querySelector('.inquiry-submit-btn');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> PROCESSING...';
            
            setTimeout(() => {
                inquiryForm.style.display = 'none';
                feedbackArea.style.display = 'block';
                submitBtn.innerHTML = originalText;
            }, 1500);
        });
    }

    // Connect all homepage CTA buttons
    const ctaSelectors = '.hero-btns .btn, .btn-discover, .btn-top, .btn-primary:not(.inquiry-submit-btn), .btn-outline';
    document.querySelectorAll(ctaSelectors).forEach(btn => {
        btn.addEventListener('click', (e) => {
            const href = btn.getAttribute('href');
            const modalExists = document.getElementById('inquiryModal');
            
            // If it's a specialized link AND the inquiry modal exists on the current page, intercept it
            if (modalExists && (!href || href === 'booking.html' || href === 'franchise.html' || href === 'about.html' || href.includes('services.html'))) {
                e.preventDefault();
                let interest = 'General';
                const text = btn.innerText.toLowerCase();
                if (text.includes('book') || href === 'booking.html') interest = 'Booking';
                if (text.includes('franchise') || href === 'franchise.html') interest = 'Franchise';
                if (text.includes('service') || href.includes('services.html')) interest = 'Service';
                openInquiry(interest);
            }
            // If modal doesn't exist, the link will function as a normal navigation to booking.html etc.
        });
    });
});


function initHeroSlider(container) {
    const slides = container.querySelectorAll('.hero-slide');
    const dots = container.querySelectorAll('.hero-nav-dot');
    let currentIndex = 0;
    let slideInterval;

    const showSlide = (index) => {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentIndex = index;
    };

    const nextSlide = () => {
        let index = (currentIndex + 1) % slides.length;
        showSlide(index);
    };

    const startInterval = () => {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 5000);
    };

    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            showSlide(idx);
            startInterval();
        });
    });

    startInterval();
}



