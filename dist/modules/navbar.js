export function initNavbar() {
    const links = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting)
                return;
            links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
        });
    }, 
    // section dianggap aktif saat melewati garis tengah layar
    { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
}
