import { revealOnScroll } from "./animasi.js";
function animateCount(el) {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix ?? "";
    const duration = 1200;
    const start = performance.now();
    function frame(now) {
        const progress = Math.min((now - start) / duration, 1);
        el.textContent = Math.round(target * progress) + suffix;
        if (progress < 1)
            requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
}
export function initAbout() {
    // foto dan tiap elemen di kolom teks muncul bergantian
    revealOnScroll("#about .about-photo-wrap, #about .col-lg-7 > *", 0.08);
    const counters = document.querySelectorAll("[data-count]");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting)
                return;
            animateCount(entry.target);
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.6 });
    counters.forEach((counter) => observer.observe(counter));
}
