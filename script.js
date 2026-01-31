// ------------------------------------------
// Parallax hero effect
// ------------------------------------------
document.addEventListener("mousemove", e => {
    const hero = document.querySelector(".hero-content");
    if (!hero) return;

    const x = (window.innerWidth / 2 - e.clientX) / 40;
    const y = (window.innerHeight / 2 - e.clientY) / 40;

    hero.style.transform = `translate(${x}px, ${y}px)`;
});

// ------------------------------------------
// Scroll reveal
// ------------------------------------------
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("reveal");
    });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal-on-scroll").forEach(el => observer.observe(el));

// ------------------------------------------
// Magnetic button
// ------------------------------------------
const magnetBtn = document.querySelector(".button");

if (magnetBtn) {
    magnetBtn.addEventListener("mousemove", e => {
        const rect = magnetBtn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        magnetBtn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
    });

    magnetBtn.addEventListener("mouseleave", () => {
        magnetBtn.style.transform = "translate(0,0)";
    });
}

// ------------------------------------------
// Show cards immediately
// ------------------------------------------
document.querySelectorAll(".card").forEach(c => c.classList.add("show"));

// ------------------------------------------
// Ambient dynamic light movement (GPU)
// ------------------------------------------
let targetX = 0;
let targetY = 0;
let currentX = 0;
let currentY = 0;

function animateLighting() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;

    document.body.style.setProperty('--tx', currentX + 'px');
    document.body.style.setProperty('--ty', currentY + 'px');

    requestAnimationFrame(animateLighting);
}
animateLighting();

// Smooth scroll affect on lighting
window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    targetX = scrollY * 0.25;
    targetY = scrollY * 0.15;
});

const toggle = document.getElementById("themeToggle");
const root = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    root.classList.add("dark");
    toggle.textContent = "☀️";
}

// Toggle on click
toggle.addEventListener("click", () => {
    root.classList.toggle("dark");

    const isDark = root.classList.contains("dark");
    toggle.textContent = isDark ? "☀️" : "🌙";
    localStorage.setItem("theme", isDark ? "dark" : "light");
});