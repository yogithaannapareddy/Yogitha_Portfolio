const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
const themeToggle = document.getElementById("themeToggle");

menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeToggle.textContent = document.body.classList.contains("light") ? "☀" : "☾";
});

const roles = [
  "Data Science Enthusiast",
  "Machine Learning Developer",
  "NLP & Generative AI Learner"
];
let roleIndex = 0, charIndex = 0, deleting = false;
const typedText = document.getElementById("typedText");

function typeRole() {
  const role = roles[roleIndex];
  typedText.textContent = role.slice(0, charIndex);

  if (!deleting && charIndex < role.length) {
    charIndex++;
    setTimeout(typeRole, 75);
  } else if (!deleting && charIndex === role.length) {
    deleting = true;
    setTimeout(typeRole, 1300);
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeRole, 40);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, 300);
  }
}
typeRole();

document.getElementById("year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, {threshold: 0.12});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:yogithaannapareddy@gmail.com?subject=${subject}&body=${body}`;
});
