export function revealOnScroll(selector, stagger = 0.1) {
    const items = document.querySelectorAll(selector);
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting)
                return;
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.2 });
    items.forEach((el, i) => {
        el.classList.add("reveal"); // otomatis, tidak perlu di HTML
        el.style.setProperty("--delay", `${i * stagger}s`);
        observer.observe(el);
    });
}
