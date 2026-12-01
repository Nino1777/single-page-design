const themeBtn = document.querySelector("#themeBtn");
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀";
}
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const dark = document.body.classList.contains("dark");
    themeBtn.textContent = dark ? "☀" : "☾";
    localStorage.setItem("theme", dark ? "dark" : "light");
});
const slides = document.querySelector(".slides");
const slideItems = document.querySelectorAll(".slide");
const prevBtn = document.querySelector("#prev");
const nextBtn = document.querySelector("#next");
const current = document.querySelector("#current");
let pos = 0;
function visibleSlides() {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 900) return 2;
    return 3;
}
function move() {
    const gap = 25;
    const width = slideItems[0].getBoundingClientRect().width + gap;
    const maxPos = Math.max(0, slideItems.length - visibleSlides());
    pos = Math.min(pos, maxPos);
    slides.style.transform = `translateX(-${pos * width}px)`;
    current.textContent = String(pos + 1).padStart(2, "0");
    prevBtn.style.opacity = pos === 0 ? ".4" : "1";
    nextBtn.style.opacity = pos === maxPos ? ".4" : "1";
}
nextBtn.addEventListener("click", () => {
    const maxPos = Math.max(0, slideItems.length - visibleSlides());
    if (pos < maxPos) {
        pos++;
        move();
    }
});
prevBtn.addEventListener("click", () => {
    if (pos > 0) {
        pos--;
        move();
    }
});
window.addEventListener("resize", move);
move();


let touchStart = 0;
slides.addEventListener("touchstart", (e) => {
    touchStart = e.changedTouches[0].clientX;
}, { passive: true });
slides.addEventListener("touchend", (e) => {
    const touchEnd = e.changedTouches[0].clientX;
    const difference = touchStart - touchEnd;
    if (difference > 50) {
        nextBtn.click();
    }
    if (difference < -50) {
        prevBtn.click();
    }
}, { passive: true });


const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});


const topBtn = document.querySelector("#topBtn");

window.addEventListener("scroll", () => {
    topBtn.classList.toggle("show", window.scrollY > 500);
});
topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
