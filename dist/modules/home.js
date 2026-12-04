/*
  HOME: efek mengetik pada teks peran
  ("Web Developer" → dihapus → "Frontend Developer" → ... berulang).
  Butuh elemen <span id="typing-text"> di HTML.
*/
export function initHome() {
    const el = document.querySelector("#typing-text");
    if (!el)
        return; // elemen tidak ada → berhenti, jangan error
    const target = el; // disalin supaya TypeScript yakin tidak null
    const roles = ["Web Developer", "Frontend Developer", "Fast Learner"]; // ganti sesuai keinginan
    let roleIndex = 0; // peran ke berapa yang sedang ditampilkan
    let charIndex = 0; // sudah berapa huruf yang tampil
    let deleting = false; // true = sedang menghapus, false = sedang mengetik
    function tick() {
        const current = roles[roleIndex];
        // Pastikan current tersedia
        if (current === undefined)
            return;
        // tambah 1 huruf saat mengetik, kurangi 1 saat menghapus
        charIndex += deleting ? -1 : 1;
        target.textContent = current.slice(0, charIndex);
        // kecepatan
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
