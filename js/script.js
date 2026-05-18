// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {

    // 1. Dynamic Pricing Calculations
    const basePrice = 80000;
    
    // Combo 2
    const qty2 = 2;
    const price2 = 160000;
    const save2 = (basePrice * qty2) - price2; // 0
    // If you want to show a realistic saving, you could modify this, but based on constraints:
    const savingsPercentage2 = save2 > 0 ? Math.round((save2 / (basePrice * qty2)) * 100) : 0;
    const ahorroCombo2El = document.getElementById('ahorro-combo-2');
    if (ahorroCombo2El) {
        if(savingsPercentage2 > 0) {
            ahorroCombo2El.textContent = `Ahorro: ${savingsPercentage2}%`;
        } else {
            ahorroCombo2El.textContent = 'Envío a tarifa estándar';
        }
    }

    // 2. Sticky Navbar
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    // 3. Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu');
    const nav = document.querySelector('.nav');
    
    mobileMenuBtn.addEventListener('click', () => {
        nav.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (nav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            mobileMenuBtn.querySelector('i').classList.remove('fa-times');
            mobileMenuBtn.querySelector('i').classList.add('fa-bars');
        });
    });

    // 4. Scroll Reveal Animations
    const revealElements = document.querySelectorAll('.reveal');
    
    const reveal = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;
        
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', reveal);
    reveal(); // Trigger on load

    // 5. FAQ Accordion
    const accordionBtns = document.querySelectorAll('.accordion-btn');
    
    accordionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            this.classList.toggle('active');
            const content = this.nextElementSibling;
            
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });

    // 6. Back to Top Button
    const backToTopBtn = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 7. Parallax Effect for Hero Image
    const parallaxEl = document.querySelector('.parallax');
    
    window.addEventListener('mousemove', (e) => {
        if (window.innerWidth > 768 && parallaxEl) {
            const x = (window.innerWidth - e.pageX * 2) / 90;
            const y = (window.innerHeight - e.pageY * 2) / 90;
            parallaxEl.style.transform = `translate(${x}px, ${y}px)`;
        }
    });

    // 8. Dynamic Year in Footer
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // 9. Infinite Testimonial Carousel
    const track = document.getElementById('testimonial-track');
    if (track) {
        const cards = Array.from(track.children);
        cards.forEach(card => {
            const clone = card.cloneNode(true);
            track.appendChild(clone);
        });
    }
});
