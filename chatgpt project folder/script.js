const nav = document.querySelector("#site-nav");
const menuToggle = document.querySelector(".menu-toggle");
const year = document.querySelector("#year");
const form = document.querySelector("#enquiryForm");
const formStatus = document.querySelector("#formStatus");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
  });

  nav.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    }
  });
}

if (form && formStatus) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const name = data.get("name").trim();
    const organisation = data.get("organisation").trim();
    const interest = data.get("interest");
    const message = data.get("message").trim();

    const subject = encodeURIComponent(`MBL Training enquiry - ${interest}`);
    const body = encodeURIComponent(
      `Name: ${name}\nOrganisation: ${organisation || "Not provided"}\nTraining interest: ${interest}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:enquiries@mbltraining.co.uk?subject=${subject}&body=${body}`;
    formStatus.textContent = "Your enquiry email is ready to send.";
  });
}
