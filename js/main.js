// WhatsApp number for the whole site: country code + number, digits only
const WA = "919873962285";
const DEFAULT_MSG = "Hello Karan Fresh Enterprise, I'd like to enquire about bulk fruits & vegetables.";
const waLink = msg => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;

document.querySelectorAll(".wa").forEach(a => {
  a.href = waLink(a.dataset.msg || DEFAULT_MSG);
  a.target = "_blank"; a.rel = "noopener";
});
document.querySelectorAll(".wa-num").forEach(el => el.textContent = WA.replace(/^(\d\d)(\d{5})(\d{5})$/, "+$1 $2 $3"));
document.querySelectorAll(".yr").forEach(el => el.textContent = new Date().getFullYear());

// header shadow + mobile menu
const header = document.querySelector("header");
addEventListener("scroll", () => header.classList.toggle("solid", scrollY > 20), {passive:true});
const menu = header.querySelector(".menu");
const setMenu = open => { header.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); menu.textContent = open ? "✕" : "☰"; };
menu.onclick = () => setMenu(!header.classList.contains("open"));
header.querySelectorAll(".nav ul a").forEach(a => a.addEventListener("click", () => setMenu(false)));

// home hero slider: the active dot's fill animation is the timer, so hover pauses it and reduced motion stops it
const slider = document.querySelector(".slider");
if (slider) {
  const slides = [...slider.querySelectorAll(".slide")], dots = [...slider.querySelectorAll(".dot")];
  let cur = 0;
  const go = n => {
    cur = (n + slides.length) % slides.length;
    slides.forEach((s, i) => { s.classList.toggle("active", i === cur); s.setAttribute("aria-hidden", i !== cur); });
    dots.forEach((d, i) => { d.classList.remove("on"); void d.offsetWidth; d.classList.toggle("on", i === cur); d.setAttribute("aria-current", i === cur); });
  };
  dots.forEach((d, i) => { d.onclick = () => go(i); d.addEventListener("animationend", () => go(cur + 1)); });
  slider.querySelector(".prev").onclick = () => go(cur - 1);
  slider.querySelector(".next").onclick = () => go(cur + 1);
  let x0 = null;
  slider.addEventListener("touchstart", e => x0 = e.touches[0].clientX, {passive:true});
  slider.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1));
    x0 = null;
  });
  go(0);
}

// contact form: no server on GitHub Pages, so the enquiry is sent as a ready-made WhatsApp message
const form = document.querySelector("#enquiry");
if (form) form.addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(form), v = k => (f.get(k) || "").toString().trim();
  const lines = [
    "Hello Karan Fresh Enterprise, I have an enquiry.",
    `Name: ${v("name")}`,
    `Phone: ${v("phone")}`,
    `Enquiry for: ${v("type")}`,
    v("date") && `Date needed: ${v("date")}`,
    v("qty") && `Guests / quantity: ${v("qty")}`,
    v("message") && `Details: ${v("message")}`,
  ].filter(Boolean);
  window.open(waLink(lines.join("\n")), "_blank", "noopener");
});
