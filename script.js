const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("open", !isExpanded);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navLinks.classList.remove("open");
  }
});

const joinForm = document.querySelector("#join-form");
const formMessage = document.querySelector("#form-message");

joinForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.classList.remove("error");

  if (!joinForm.checkValidity()) {
    formMessage.textContent = "Please enter your name, a valid email, department, and year of study.";
    formMessage.classList.add("error");
    joinForm.reportValidity();
    return;
  }

  const name = joinForm.elements.name.value.trim();
  formMessage.textContent = `Thanks, ${name}! Your interest is noted. We'll be in touch soon.`;
  joinForm.reset();
});
