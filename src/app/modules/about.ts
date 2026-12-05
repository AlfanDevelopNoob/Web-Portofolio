import { revealOnScroll } from "./animasi.js";

export function initAbout(): void {
  revealOnScroll("#about .about-photo-wrap, #about .col-lg-7 > *", 0.08);
}