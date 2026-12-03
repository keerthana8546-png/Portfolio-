// Typing effect
const words = ["Hi, I'm Keerthana.", "I build React.js apps.", "I design in Figma.", "I create clean interfaces."];
const typed = document.getElementById("typed");
let w = 0, c = 0, deleting = false;
function type() {
  const word = words[w];
  typed.textContent = word.slice(0, c);
  if (!deleting && c === word.length) { deleting = true; return setTimeout(type, 1400); }
  if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; }
  c += deleting ? -1 : 1;
  setTimeout(type, deleting ? 40 : 90);
}
type();

// Mobile menu
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  menu.classList.remove("open"); burger.setAttribute("aria-expanded", false);
}));

// Reveal on scroll + skill bars
document.querySelectorAll(".section > *, .card, .item").forEach(el => el.classList.add("reveal"));
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("show");
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Scroll progress, back-to-top, active link
const progress = document.getElementById("progress");
const totop = document.getElementById("totop");
const links = [...document.querySelectorAll("#menu a:not(.btn-small)")];
const sections = links.map(l => document.querySelector(l.getAttribute("href")));
addEventListener("scroll", () => {
  const h = document.documentElement;
  progress.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
  totop.classList.toggle("show", h.scrollTop > 500);
  const y = h.scrollTop + 120;
  sections.forEach((s, i) => links[i].classList.toggle("active", s.offsetTop <= y && s.offsetTop + s.offsetHeight > y));
}, { passive: true });
totop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

// Contact form: validate, then open the visitor's email app
const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");
form.addEventListener("submit", e => {
  e.preventDefault();
  const name = form.name.value.trim(), email = form.email.value.trim(), text = form.message.value.trim();
  if (!name || !text || !/^\S+@\S+\.\S+$/.test(email)) {
    msg.className = "form-msg err"; msg.textContent = "Please fill in your name, a valid email and a message."; return;
  }
  msg.className = "form-msg ok"; msg.textContent = "Opening your email app...";
  location.href = `mailto:keerthanamurugesan43@gmail.com?subject=${encodeURIComponent("Portfolio message from " + name)}&body=${encodeURIComponent(text + "\n\n" + email)}`;
  form.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
