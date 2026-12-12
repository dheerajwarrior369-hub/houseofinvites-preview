// Orders go to this WhatsApp number (country code first, digits only, e.g. "9198XXXXXXXX").
// While it is empty the order links stay hidden.
const WHATSAPP = "919131832039";

// The six sample cards are written in index.html (pictures: art/s/<id>-0..3.webp, real screens of each sample).

const root = document.documentElement;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!WHATSAPP) root.classList.add("no-orders");

const orderLink = (design) => "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(
  "Hi House of Invites, I would like " + (design ? `the "${design}" invitation` : "a wedding invitation") + ". Our wedding date is: ");

if (WHATSAPP) for (const a of document.querySelectorAll(".order")) {
  a.href = orderLink(a.dataset.design);
  a.target = "_blank";
  a.rel = "noopener";
}

// Each phone quietly turns through its real screens while it is on screen.
const phones = [...document.querySelectorAll("[data-cycle]")];
const visible = new Set();
const wake = (phone) => {
  for (const img of phone.querySelectorAll("img[data-src]")) { img.src = img.dataset.src; img.removeAttribute("data-src"); }
};
if (!still && "IntersectionObserver" in window) {
  const watch = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) { wake(e.target); visible.add(e.target); } else visible.delete(e.target);
    }
  }, { rootMargin: "120px 0px" });
  phones.forEach((p) => watch.observe(p));
  let tick = 0;
  setInterval(() => {
    if (document.hidden) return;
    tick++;
    phones.forEach((phone, i) => {
      if (!visible.has(phone) || (tick + i) % 2) return; // neighbours take turns
      const imgs = [...phone.querySelectorAll("img")].filter((img) => img.complete && img.naturalWidth);
      if (imgs.length < 2) return;
      const now = imgs.findIndex((img) => img.classList.contains("on"));
      imgs.forEach((img) => img.classList.remove("on"));
      imgs[(now + 1) % imgs.length].classList.add("on");
    });
  }, 1600);
}

// The order bar appears on phones once the visitor has scrolled past the first screen,
// and steps aside when the closing order button is in view.
const dock = document.querySelector(".dock");
const closing = document.querySelector(".close-copy .button");
const place = () => {
  const end = closing.getBoundingClientRect();
  dock.classList.toggle("show", scrollY > innerHeight * 0.9 && !(end.top < innerHeight && end.bottom > 0));
};
addEventListener("scroll", place, { passive: true });
place();
