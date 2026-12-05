/*
  ABOUT: membuat foto dan teks muncul bergantian saat di-scroll.
  Logika animasinya ada di reveal.ts, jadi file ini cuma menunjuk
  elemen mana yang dianimasikan.
*/
import { revealOnScroll } from "./animasi.js";
export function initAbout() {
    // foto + tiap elemen di kolom teks, jeda 0.08 detik antar elemen
    revealOnScroll("#about .about-photo-wrap, #about .col-lg-7 > *", 0.08);
}
