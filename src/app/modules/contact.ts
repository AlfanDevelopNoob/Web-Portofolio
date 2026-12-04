declare const emailjs: {
  init: (options: { publicKey: string }) => void;
  sendForm: (
    serviceId: string,
    templateId: string,
    form: HTMLFormElement
  ) => Promise<unknown>;
};

const SERVICE_ID = "service_046v92f";
const TEMPLATE_ID = "template_9u9tbmt";
const PUBLIC_KEY = "xPlrg6pVlwnZAXOhR";
const WA_NUMBER = "6285236858434"; 
type Mode = "email" | "wa";

function initToggle(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>(
    ".contact-toggle button"
  );
  const panels = document.querySelectorAll<HTMLElement>(".contact-panel");

  function setMode(mode: Mode): void {
    buttons.forEach((btn) => {
      const active = btn.dataset.mode === mode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.mode !== mode;
    });
  }

  buttons.forEach((btn) =>
    btn.addEventListener("click", () => setMode(btn.dataset.mode as Mode))
  );
}

function initEmail(): void {
  const form = document.querySelector<HTMLFormElement>("#contact-form");
  const btn = document.querySelector<HTMLButtonElement>("#send-btn");
  const status = document.querySelector<HTMLElement>("#form-status");
  if (!form || !btn || !status) return;

  emailjs.init({ publicKey: PUBLIC_KEY });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    btn.disabled = true;
    status.className = "mt-3 mb-0 text-center";
    status.textContent = "Mengirim...";

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form);
      status.textContent = "Pesan terkirim, terima kasih!";
      status.classList.add("ok");
      form.reset();
    }  catch (error) {
      console.error("EmailJS Error:", error);
      status.textContent = "Gagal mengirim, coba lagi.";
      status.classList.add("err");
    } finally {
      btn.disabled = false;
    }
  });
}

function initWhatsApp(): void {
  const form = document.querySelector<HTMLFormElement>("#wa-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("wa_name") ?? "").trim();
    const message = String(data.get("wa_message") ?? "").trim();

    const text = `Halo, saya ${name}.\n\n${message}`;
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank", "noopener");
    form.reset();
  });
}

export function initContact(): void {
  initToggle();
  initEmail();
  initWhatsApp();
}