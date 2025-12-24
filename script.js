/*Scroll Doux pour Navigation*/
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70,
                behavior: "smooth"
            });
        }
    });
});





/* 
   Animation Section on Scroll */
const revealElements = document.querySelectorAll(".hero-section, .task, .faq-box, .faq-image, .management");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.2 });

revealElements.forEach(el => observer.observe(el));

/* Animation CSS ajoutée automatiquement */
const style = document.createElement("style");
style.innerHTML = `
.show {
    opacity: 1 !important;
    transform: translateY(0) !important;
}
.hero-section, .task, .faq-box, .faq-image, .management {
    opacity: 0;
    transform: translateY(40px);
    transition: .8s ease-out;
}
`;
document.head.appendChild(style);


/* ============================
   FAQ Accordion Animation
=============================== */
document.querySelectorAll(".faq-item").forEach(item => {
    const btn = item.querySelector(".faq-question");

    btn.addEventListener("click", () => {
        item.classList.toggle("open");

        const answer = item.querySelector(".faq-answer");
        const arrow = item.querySelector(".arrow");

        if (item.classList.contains("open")) {
            answer.style.display = "block";
            arrow.style.transform = "rotate(180deg)";
        } else {
            answer.style.display = "none";
            arrow.style.transform = "rotate(0deg)";
        }
    });
});


/* ============================
   Menu Active Highlight
=============================== */
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let scrollPos = window.scrollY + 100;

    navLinks.forEach(link => {
        const section = document.querySelector(link.getAttribute("href"));
        if (!section) return;

        if (
            scrollPos >= section.offsetTop &&
            scrollPos <= section.offsetTop + section.offsetHeight
        ) {
            navLinks.forEach(l => l.classList.remove("active-link"));
            link.classList.add("active-link");
        }
    });
});

/* style du lien actif */
const style2 = document.createElement("style");
style2.innerHTML = `
.active-link {
    color: #6a0dad !important;
    font-weight: bold;
    border-bottom: 2px solid #6a0dad;
    padding-bottom: 3px;
}
`;
document.head.appendChild(style2);


/* ============================
   Animations au survol
=============================== */
document.querySelectorAll(".btn, .cta-button, .Signin").forEach(btn => {
    btn.addEventListener("mouseenter", () => {
        btn.style.transform = "scale(1.08)";
        btn.style.transition = "0.3s ease";
    });
    btn.addEventListener("mouseleave", () => {
        btn.style.transform = "scale(1)";
    });
});
