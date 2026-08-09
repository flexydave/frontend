// ==========================================================================
// 1. Preloader
// ==========================================================================
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => preloader.classList.add('hidden'), 1500);
});

// ==========================================================================
// 2. Sticky Navbar & Active Link on Scroll
// ==========================================================================
const header = document.getElementById('header');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    // Sticky Navbar
    if (window.scrollY > 50) header.classList.add('scrolled');
    else header.classList.remove('scrolled');

    // Active Link Highlighting
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });

    // Scroll to Top Button
    const scrollTopBtn = document.getElementById('scrollTop');
    if (window.scrollY > 500) scrollTopBtn.classList.add('show');
    else scrollTopBtn.classList.remove('show');
});

// ==========================================================================
// 3. Mobile Menu Toggle
// ==========================================================================
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Auto-close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ==========================================================================
// 4. Scroll to Top Button Click
// ==========================================================================
document.getElementById('scrollTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ==========================================================================
// 5. Typing Animation (Hero)
// ==========================================================================
const typingText = document.getElementById('typingText');
const titles = ['Precision', 'Luxury', 'Confidence', 'Style'];
let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentTitle = titles[titleIndex];
    if (isDeleting) {
        typingText.textContent = currentTitle.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentTitle.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 150;
    if (!isDeleting && charIndex === currentTitle.length) {
        typeSpeed = 2000; // Pause at end
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        typeSpeed = 500; // Pause before next word
    }
    setTimeout(typeEffect, typeSpeed);
}
setTimeout(typeEffect, 2000);

// ==========================================================================
// 6. Reveal Animations on Scroll (Intersection Observer)
// ==========================================================================
const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => revealObserver.observe(el));

// ==========================================================================
// 7. Animated Counters
// ==========================================================================
const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = +counter.getAttribute('data-target');
            let count = 0;
            const speed = 2000 / target;

            const updateCount = () => {
                if (count < target) {
                    count += 1;
                    counter.innerText = count + (target >= 10 ? '+' : '');
                    setTimeout(updateCount, speed);
                } else {
                    counter.innerText = target + '+';
                }
            };
            updateCount();
            counterObserver.unobserve(counter);
        }
    });
}, { threshold: 0.5 });

counters.forEach(c => counterObserver.observe(c));

// ==========================================================================
// 8. Gallery Lightbox
// ==========================================================================
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const imgSrc = item.getAttribute('data-img');
        lightboxImg.src = imgSrc;
        lightbox.classList.add('active');
    });
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('active');
});

// ==========================================================================
// 9. Testimonial Slider
// ==========================================================================
const testimonialTrack = document.getElementById('testimonialTrack');
const testimonials = document.querySelectorAll('.testimonial-card');
let testimonialIndex = 0;

function moveTestimonial() {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    testimonialTrack.style.transform = `translateX(-${testimonialIndex * 100}%)`;
}
setInterval(moveTestimonial, 5000); // Auto-play every 5 seconds

// ==========================================================================
// 10. FAQ Accordion
// ==========================================================================
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const icon = item.querySelector('.faq-icon');

    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        faqItems.forEach(i => {
            i.classList.remove('active');
            const iIcon = i.querySelector('.faq-icon');
            if (iIcon) iIcon.textContent = '+';
        });

        if (!isActive) {
            item.classList.add('active');
            if (icon) icon.textContent = '−';
        }
    });
});

// ==========================================================================
// 11. Ripple Effect on Buttons
// ==========================================================================
const rippleBtns = document.querySelectorAll('.ripple');

rippleBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
        const x = e.clientX - e.target.getBoundingClientRect().left;
        const y = e.clientY - e.target.getBoundingClientRect().top;

        const ripple = document.createElement('span');
        ripple.classList.add('ripple-effect');
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// ==========================================================================
// 12. Booking Form Validation
// ==========================================================================
const bookingForm = document.getElementById('bookingForm');

bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    let isValid = true;

    bookingForm.querySelectorAll('.form-group').forEach(group => {
        const input = group.querySelector('input, select, textarea');
        const errorMsg = group.querySelector('.error-msg');
        group.classList.remove('error');

        if (input && !input.value.trim()) {
            group.classList.add('error');
            errorMsg.textContent = 'This field is required';
            isValid = false;
        } else if (input && input.type === 'email' && !validateEmail(input.value)) {
            group.classList.add('error');
            errorMsg.textContent = 'Please enter a valid email';
            isValid = false;
        } else if (input && input.type === 'tel' && input.value.length < 10) {
            group.classList.add('error');
            errorMsg.textContent = 'Please enter a valid phone number';
            isValid = false;
        }
    });

    if (isValid) {

        const formData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        message: document.getElementById("message").value
    };

    try {   
        status.textContent = "Sending...";  

        const response = await fetch("https://backend-3goz.onrender.com/contact", { 
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });  

        const data = await response.json();

        if (data.success) {
        const submitBtn = bookingForm.querySelector('button[type="submit"]');
        submitBtn.textContent = 'Booking Confirmed! ✓';
        submitBtn.style.background = 'linear-gradient(135deg, #10b981, #06b6d4)';
        bookingForm.reset();
        
        setTimeout(() => {
            submitBtn.textContent = 'Confirm Booking';
            submitBtn.style.background = '';
        }, 3000);
            status.textContent = "Message sent successfully!";
            
        } else {
            status.textContent = data.message;
        }

    } catch (error) {
        console.error(error);
        status.textContent = "Something went wrong. Please try again.";
    }


        
    }
});

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}