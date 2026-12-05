export function initHome() {
    const el = document.querySelector("#typing-text");
    if (!el)
        return;
    const target = el;
    const roles = ["Web Developer", "Frontend Developer", "Fast Learner"];
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    function tick() {
        const current = roles[roleIndex];
        if (current === undefined)
            return;
        charIndex += deleting ? -1 : 1;
        target.textContent = current.slice(0, charIndex);
        let delay = deleting ? 50 : 100;
        if (!deleting && charIndex === current.length) {
            deleting = true;
            delay = 1500;
        }
        else if (deleting && charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            delay = 400;
        }
        setTimeout(tick, delay);
    }
    tick();
}
