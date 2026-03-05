const roles = [
    "Frontend Developer.",
    "Backend Developer.",
    "Python Developer.",
    "Django Developer."
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const roleElement = document.getElementById("role");

function typeEffect() {
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
        roleElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    } else {
        roleElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    }

    let speed = isDeleting ? 60 : 120;

    if (!isDeleting && charIndex === currentRole.length) {
        speed = 1900; // pause after typing
        isDeleting = true;
    }

    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 1000;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();
 
// Read More Toggle
const btn = document.getElementById("readMoreBtn");
const extra = document.getElementById("extraContent");

btn.addEventListener("click", () => {
    if (extra.style.display === "block") {
        extra.style.display = "none";
        btn.textContent = "Read more";
    } else {
        extra.style.display = "block";
        btn.textContent = "Read less";
    }
});

// Skill cards
const skillCards = document.querySelectorAll(".skill-card");

skillCards.forEach((card, index) => {
    card.style.opacity = 0;
    card.style.transform = "translateY(20px)";

    setTimeout(() => {
        card.style.transition = "0.6s ease";
        card.style.opacity = 1;
        card.style.transform = "translateY(0)";
    }, index * 120);
});

// Certifications
const carousel = document.getElementById("carousel");
const track = document.getElementById("carouselTrack");

// Clone slides for infinite effect
const cards = [...track.children];
cards.forEach(card => {
    const clone = card.cloneNode(true);
    track.appendChild(clone);
});

let x = 0;
let speed = 0.6;
let isPaused = false;

function animate() {
    if (!isPaused) {
        x += speed;

        const cardWidth = cards[0].offsetWidth + 25;
        if (x >= cardWidth * cards.length) {
            x = 0;
        }

        track.style.transform = `translateX(-${x}px)`;
    }
    requestAnimationFrame(animate);
}

carousel.addEventListener("mouseenter", () => {
    isPaused = true;
});

carousel.addEventListener("mouseleave", () => {
    isPaused = false;
});

animate();

/* Modal Functions */
function openModal(icon) {
    const imgSrc = icon.closest(".cert-card").querySelector("img").src;
    document.getElementById("modalImg").src = imgSrc;
    document.getElementById("certModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("certModal").style.display = "none";
}

// Project Section
const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";

    setTimeout(() => {
        card.style.transition = "0.6s ease";
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
    }, index * 150);
});

// Filter Buttons
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCard = document.querySelectorAll(".project-card");

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        // Active button
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter;

        projectCard.forEach(card => {
            if (filter === "all" || card.dataset.category === filter) {
                card.style.display = "block";
                setTimeout(() => {
                    card.style.opacity = "1";
                    card.style.transform = "scale(1)";
                }, 50);
            } else {
                card.style.opacity = "0";
                card.style.transform = "scale(0.9)";
                setTimeout(() => {
                    card.style.display = "none";
                }, 300);
            }
        });
    });
});

// Contact Form
const contactForm = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    statusText.textContent = "Thank you! Your message has been sent successfully.";
    contactForm.reset();

    setTimeout(() => {
        statusText.textContent = "";
    }, 4000);
});

// CV download
function downloadCV() {
    window.open("https://drive.google.com/drive/folders/19m8Etq7B1JACMcv93yUEhEyUYxejhDfu", "_blank");
}






