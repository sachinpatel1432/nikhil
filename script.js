document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. SYSTEM INITIALIZATION & PRELOADER
    // ==========================================
    const preloader = document.getElementById("preloader");
    window.addEventListener("load", () => {
        if(preloader) {
            preloader.style.opacity = "0";
            setTimeout(() => {
                preloader.style.display = "none";
                // System trigger for counter initializations post loading window
                initCounters();
            }, 500);
        }
    });

    // Fallback system mechanism if window load events hang
    setTimeout(() => {
        if(preloader && preloader.style.display !== "none") {
            preloader.style.opacity = "0";
            setTimeout(() => preloader.style.display = "none", 500);
        }
    }, 2500);

    // ==========================================
    // 2. BACKGROUND ELECTRICAL PARTICLE CANVAS
    // ==========================================
    const canvas = document.getElementById("particle-canvas");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        let particlesArray = [];
        const numberOfParticles = 45;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 1.5 + 0.5;
                this.speedX = Math.random() * 0.5 - 0.25;
                this.speedY = Math.random() * 0.5 - 0.25;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x > canvas.width) this.x = 0;
                else if (this.x < 0) this.x = canvas.width;
                if (this.y > canvas.height) this.y = 0;
                else if (this.y < 0) this.y = canvas.height;
            }
            draw() {
                const currentTheme = document.documentElement.getAttribute("data-theme");
                ctx.fillStyle = currentTheme === "light" ? "rgba(0, 114, 255, 0.3)" : "rgba(0, 242, 254, 0.3)";
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const initParticles = () => {
            particlesArray = [];
            for (let i = 0; i < numberOfParticles; i++) {
                particlesArray.push(new Particle());
            }
        };
        initParticles();

        const connectParticles = () => {
            let opacityValue = 1;
            const currentTheme = document.documentElement.getAttribute("data-theme");
            for (let a = 0; a < particlesArray.length; a++) {
                for (let b = a; b < particlesArray.length; b++) {
                    let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x))
                                 + ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
                    if (distance < (canvas.width / 9) * (canvas.height / 9)) {
                        opacityValue = 1 - (distance / 12000);
                        ctx.strokeStyle = currentTheme === "light" ? `rgba(0, 114, 255, ${opacityValue * 0.08})` : `rgba(0, 242, 254, ${opacityValue * 0.08})`;
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                        ctx.stroke();
                    }
                }
            }
        };

        const animateParticles = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
            }
            connectParticles();
            requestAnimationFrame(animateParticles);
        };
        animateParticles();
    }

    // ==========================================
    // 3. DARK / LIGHT THEME ENGINE
    // ==========================================
    const themeToggleBtn = document.getElementById("theme-toggle");
    if(themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            const currentTheme = document.documentElement.getAttribute("data-theme");
            let newTheme = "dark";
            let iconClass = "fas fa-moon";

            if (currentTheme === "dark") {
                newTheme = "light";
                iconClass = "fas fa-sun";
            }

            document.documentElement.setAttribute("data-theme", newTheme);
            themeToggleBtn.querySelector("i").className = iconClass;
        });
    }

    // ==========================================
    // 4. MOBILE HAMBURGER MENU CONTROLLER
    // ==========================================
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    if(hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });

        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
            });
        });
    }

    // ==========================================
    // 5. AUTO-TYPING HERO ENGINE
    // ==========================================
    const stringsArray = [
        "Electronics Engineer.",
        "IoT Developer.",
        "Embedded Systems Enthusiast.",
        "Graduate Engineer Trainee Aspirant."
    ];
    let stringIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingTarget = document.getElementById("typing-text");

    const runTypingEngine = () => {
        if (!typingTarget) return;
        const currentString = stringsArray[stringIndex];
        
        if (!isDeleting) {
            typingTarget.textContent = currentString.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === currentString.length) {
                isDeleting = true;
                setTimeout(runTypingEngine, 1800); // Wait state at full string output
                return;
            }
        } else {
            typingTarget.textContent = currentString.substring(0, charIndex - 1);
            charIndex--;

            if (charIndex === 0) {
                isDeleting = false;
                stringIndex = (stringIndex + 1) % stringsArray.length;
            }
        }
        
        const typingSpeed = isDeleting ? 40 : 80;
        setTimeout(runTypingEngine, typingSpeed);
    };
    
    if(typingTarget) setTimeout(runTypingEngine, 600);

    // ==========================================
    // 6. SCROLL REVEAL & INTERSECTION LOGIC
    // ==========================================
    const revealItems = document.querySelectorAll(".scroll-reveal");
    const skillCards = document.querySelectorAll(".skill-card");

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                
                // If target item is a skill card, trigger inner progress animation
                if(entry.target.classList.contains("skill-card")) {
                    const progress = entry.target.querySelector(".progress");
                    const TargetPercentage = entry.target.getAttribute("data-skill");
                    if(progress) progress.style.width = `${TargetPercentage}%`;
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealItems.forEach(item => revealObserver.observe(item));
    skillCards.forEach(card => revealObserver.observe(card));

    // ==========================================
    // 7. ANIMATED METRICS COUNTER ENGINE
    // ==========================================
    function initCounters() {
        const counters = document.querySelectorAll(".counter-number");
        
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if(entry.isIntersecting) {
                    const targetValue = parseInt(entry.target.getAttribute("data-target"));
                    let currentCount = 0;
                    const duration = 2000; // 2 seconds total running count loop
                    const incrementStep = targetValue / (duration / 16); // ~60fps evaluation

                    const updateCounter = () => {
                        currentCount += incrementStep;
                        if(currentCount < targetValue) {
                            entry.target.textContent = Math.ceil(currentCount);
                            requestAnimationFrame(updateCounter);
                        } else {
                            entry.target.textContent = targetValue;
                        }
                    };
                    requestAnimationFrame(updateCounter);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => counterObserver.observe(counter));
    }

    // ==========================================
    // 8. NAVIGATION ACTIVATION & STICKY TRACKING
    // ==========================================
    const sections = document.querySelectorAll("section");
    const headerElement = document.querySelector(".navbar");
    const backToTopBtn = document.getElementById("back-to-top");

    window.addEventListener("scroll", () => {
        const scrollPosition = window.scrollY;

        // Sticky configuration styling toggle
        if (scrollPosition > 50) {
            headerElement.classList.add("scrolled");
        } else {
            headerElement.classList.remove("scrolled");
        }

        // Back to Top conditional visualization
        if (scrollPosition > 600) {
            backToTopBtn.classList.add("visible");
        } else {
            backToTopBtn.classList.remove("visible");
        }

        // Active page section highlighting map navigation tracking
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute("id");

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                document.querySelectorAll(".nav-link").forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${sectionId}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    });

    // Back to top execution action hook
    if(backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // ==========================================
    // 9. CLIENT INTERACTION VALIDATION SYSTEM
    // ==========================================
    const contactForm = document.getElementById("portfolio-contact-form");
    if(contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            // Client side sanitization extraction fields
            const name = document.getElementById("form-name").value.trim();
            const email = document.getElementById("form-email").value.trim();
            const subject = document.getElementById("form-subject").value.trim();
            const message = document.getElementById("form-message").value.trim();

            if(!name || !email || !subject || !message) {
                alert("Processing Error: Please verify all systemic fields contain accurate string logs.");
                return;
            }

            // Simulated form parsing confirmation response layout
            const submitBtn = contactForm.querySelector("button[type='submit']");
            const originalText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = `Transmitting Data... <i class="fas fa-spinner fa-spin"></i>`;

            setTimeout(() => {
                alert(`Thank you, ${name}! Your hardware signal message link request has been simulated successfully to nikhilsingh112005@gmail.com.`);
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }, 1500);
        });
    }
});

