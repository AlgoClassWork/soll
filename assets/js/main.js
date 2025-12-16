/* =========================================
   SOLL AGENCY - Main JavaScript
   ========================================= */

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
  // Initialize all modules
  Preloader.init();
  CustomCursor.init();
  Header.init();
  MobileMenu.init();
  SmoothScroll.init();
  HeroAnimations.init();
  ScrollAnimations.init();
  PortfolioCarousel.init();
  ServicesCards.init();
  AboutParallax.init();
});

/* =========================================
   PRELOADER
   ========================================= */
const Preloader = {
  init() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    // Add loading class to body
    document.body.classList.add('loading');

    // Hide preloader after content loads
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.classList.remove('loading');
        
        // Trigger hero animations after preloader hides
        setTimeout(() => {
          HeroAnimations.play();
        }, 300);
      }, 1000); // Minimum display time
    });
  }
};

/* =========================================
   CUSTOM CURSOR
   ========================================= */
const CustomCursor = {
  cursor: null,
  follower: null,
  posX: 0,
  posY: 0,
  mouseX: 0,
  mouseY: 0,

  init() {
    // Check for touch device
    if ('ontouchstart' in window) return;

    this.cursor = document.getElementById('cursor');
    this.follower = document.getElementById('cursor-follower');
    
    if (!this.cursor || !this.follower) return;

    // Mouse move
    document.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
      
      // Instant cursor position
      this.cursor.style.left = `${this.mouseX}px`;
      this.cursor.style.top = `${this.mouseY}px`;
    });

    // Animate follower with delay
    this.animateFollower();

    // Hover effects on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .portfolio-card, .service-card');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => this.follower.classList.add('hovering'));
      el.addEventListener('mouseleave', () => this.follower.classList.remove('hovering'));
    });

    // Click effect
    document.addEventListener('mousedown', () => this.follower.classList.add('clicking'));
    document.addEventListener('mouseup', () => this.follower.classList.remove('clicking'));
  },

  animateFollower() {
    // Smooth follow with delay
    this.posX += (this.mouseX - this.posX) * 0.1;
    this.posY += (this.mouseY - this.posY) * 0.1;
    
    this.follower.style.left = `${this.posX}px`;
    this.follower.style.top = `${this.posY}px`;
    
    requestAnimationFrame(() => this.animateFollower());
  }
};

/* =========================================
   HEADER
   ========================================= */
const Header = {
  header: null,
  lastScroll: 0,

  init() {
    this.header = document.getElementById('header');
    if (!this.header) return;

    // Initial check
    this.checkScroll();
    this.checkHeroPosition();

    // Scroll listener
    window.addEventListener('scroll', () => {
      this.checkScroll();
      this.checkHeroPosition();
    }, { passive: true });
  },

  checkScroll() {
    const currentScroll = window.pageYOffset;
    
    // Add/remove scrolled class
    if (currentScroll > 100) {
      this.header.classList.add('scrolled');
    } else {
      this.header.classList.remove('scrolled');
    }

    this.lastScroll = currentScroll;
  },

  checkHeroPosition() {
    const hero = document.getElementById('hero');
    if (!hero) return;

    const heroBottom = hero.offsetHeight - 100;
    const currentScroll = window.pageYOffset;

    // Toggle dark/light header based on hero position
    if (currentScroll < heroBottom) {
      this.header.classList.add('at-hero');
    } else {
      this.header.classList.remove('at-hero');
    }
  }
};

/* =========================================
   MOBILE MENU
   ========================================= */
const MobileMenu = {
  burger: null,
  menu: null,
  links: null,

  init() {
    this.burger = document.getElementById('burger');
    this.menu = document.getElementById('mobile-menu');
    this.links = document.querySelectorAll('.mobile-nav-link, .mobile-cta');
    
    if (!this.burger || !this.menu) return;

    // Toggle menu
    this.burger.addEventListener('click', () => this.toggle());

    // Close menu on link click
    this.links.forEach(link => {
      link.addEventListener('click', () => this.close());
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.menu.classList.contains('active')) {
        this.close();
      }
    });
  },

  toggle() {
    this.burger.classList.toggle('active');
    this.menu.classList.toggle('active');
    document.body.classList.toggle('menu-open');
  },

  close() {
    this.burger.classList.remove('active');
    this.menu.classList.remove('active');
    document.body.classList.remove('menu-open');
  }
};

/* =========================================
   SMOOTH SCROLL
   ========================================= */
const SmoothScroll = {
  init() {
    // Handle anchor links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        
        const headerHeight = document.getElementById('header')?.offsetHeight || 0;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      });
    });
  }
};

/* =========================================
   HERO ANIMATIONS (GSAP)
   ========================================= */
const HeroAnimations = {
  timeline: null,

  init() {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);

    // Create timeline but don't play yet
    this.timeline = gsap.timeline({ paused: true });

    const heroWords = document.querySelectorAll('[data-animation="hero-word"]');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const scrollIndicator = document.querySelector('.hero-scroll-indicator');
    const yearBadge = document.querySelector('.hero-year');

    // Hero words animation
    this.timeline.to(heroWords, {
      y: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out'
    });

    // Subtitle
    if (heroSubtitle) {
      this.timeline.to(heroSubtitle, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out'
      }, '-=0.4');
    }

    // Scroll indicator & year
    this.timeline.to([scrollIndicator, yearBadge], {
      opacity: 1,
      duration: 0.6,
      ease: 'power2.out'
    }, '-=0.2');
  },

  play() {
    if (this.timeline) {
      this.timeline.play();
    }
  }
};

/* =========================================
   SCROLL ANIMATIONS (GSAP)
   ========================================= */
const ScrollAnimations = {
  init() {
    // Animate elements with data-animation attribute
    gsap.utils.toArray('[data-animation="fade-up"]').forEach(element => {
      gsap.to(element, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });
    });

    gsap.utils.toArray('[data-animation="fade-in"]').forEach(element => {
      gsap.to(element, {
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });
    });

    // Pricing rows stagger
    const pricingRows = document.querySelectorAll('.pricing-row');
    if (pricingRows.length) {
      gsap.to(pricingRows, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.pricing-list',
          start: 'top 70%',
          toggleActions: 'play none none none'
        }
      });

      // Set initial state
      gsap.set(pricingRows, { y: 40, opacity: 0 });
    }

    // Footer CTA title
    const footerTitle = document.querySelector('.footer-cta-title');
    if (footerTitle) {
      const spans = footerTitle.querySelectorAll('span');
      gsap.set(spans, { y: 60, opacity: 0 });
      
      gsap.to(spans, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerTitle,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      });
    }
  }
};

/* =========================================
   PORTFOLIO CAROUSEL
   ========================================= */
const PortfolioCarousel = {
  carousel: null,
  prevBtn: null,
  nextBtn: null,
  cardWidth: 0,
  gap: 32,

  init() {
    this.carousel = document.getElementById('portfolio-carousel');
    this.prevBtn = document.querySelector('.portfolio-arrow-prev');
    this.nextBtn = document.querySelector('.portfolio-arrow-next');
    
    if (!this.carousel) return;

    // Calculate card width
    const firstCard = this.carousel.querySelector('.portfolio-card');
    if (firstCard) {
      this.cardWidth = firstCard.offsetWidth + this.gap;
    }

    // Navigation buttons
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.scroll('prev'));
    }
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.scroll('next'));
    }

    // Update button states on scroll
    this.carousel.addEventListener('scroll', () => this.updateButtons(), { passive: true });
    this.updateButtons();
  },

  scroll(direction) {
    const scrollAmount = direction === 'next' ? this.cardWidth : -this.cardWidth;
    this.carousel.scrollBy({
      left: scrollAmount,
      behavior: 'smooth'
    });
  },

  updateButtons() {
    if (!this.prevBtn || !this.nextBtn) return;

    const { scrollLeft, scrollWidth, clientWidth } = this.carousel;
    
    this.prevBtn.disabled = scrollLeft <= 0;
    this.nextBtn.disabled = scrollLeft >= scrollWidth - clientWidth - 10;
  }
};

/* =========================================
   SERVICES CARDS ANIMATION
   ========================================= */
const ServicesCards = {
  init() {
    const cards = document.querySelectorAll('.service-card');
    if (!cards.length) return;

    // Animate cards on scroll with stagger
    cards.forEach((card, index) => {
      gsap.to(card, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: index * 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none none',
          onEnter: () => card.classList.add('is-visible')
        }
      });
    });
  }
};

/* =========================================
   ABOUT PARALLAX (GSAP)
   ========================================= */
const AboutParallax = {
  init() {
    // Only apply on desktop
    if (window.innerWidth < 768) return;

    const words = document.querySelectorAll('.about-word');
    const photos = document.querySelectorAll('.about-photo');

    // Parallax for words
    words.forEach(word => {
      const speed = parseFloat(word.dataset.speed) || 0.2;
      
      gsap.to(word, {
        y: () => -150 * speed,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    });

    // Parallax for photos
    photos.forEach(photo => {
      const speed = parseFloat(photo.dataset.speed) || 0.3;
      
      gsap.to(photo, {
        y: () => -200 * speed,
        rotation: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    });
  }
};

/* =========================================
   UTILITY FUNCTIONS
   ========================================= */
const Utils = {
  // Debounce function
  debounce(func, wait = 100) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  // Throttle function
  throttle(func, limit = 100) {
    let inThrottle;
    return function executedFunction(...args) {
      if (!inThrottle) {
        func(...args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  // Check if element is in viewport
  isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }
};

/* =========================================
   RESIZE HANDLER
   ========================================= */
window.addEventListener('resize', Utils.debounce(() => {
  // Refresh ScrollTrigger on resize
  ScrollTrigger.refresh();
}, 250));
