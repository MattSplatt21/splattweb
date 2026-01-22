const phoneParts = ["064", "652", "3267"];
const emailParts = ["matteokemsley2021", "gmail", "com"];

const phoneLink = document.getElementById("phone-link");
const emailLink = document.getElementById("email-link");
const phoneReveal = document.getElementById("phone-reveal");
const emailReveal = document.getElementById("email-reveal");
const year = document.getElementById("year");
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

const phoneNumber = phoneParts.join(" ");
const phoneTel = phoneParts.join("");
const emailAddress = `${emailParts[0]}@${emailParts[1]}.${emailParts[2]}`;

const revealContact = (button, link, text, href) => {
  if (!button || !link) return;
  button.addEventListener("click", () => {
    link.textContent = text;
    link.href = href;
    link.hidden = false;
    button.remove();
  });
};

revealContact(phoneReveal, phoneLink, phoneNumber, `tel:${phoneTel}`);
revealContact(emailReveal, emailLink, emailAddress, `mailto:${emailAddress}`);

const leadForm = document.getElementById("lead-form");

if (leadForm) {
  leadForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(leadForm);
    const leadEmail = formData.get("email");
    const leadPhone = formData.get("phone");
    const leadDetails = formData.get("details");
    const subject = "New Splatt-Web callback request";
    const body = [
      `Email: ${leadEmail || "N/A"}`,
      `Phone: ${leadPhone || "N/A"}`,
      `Details: ${leadDetails || "N/A"}`,
    ].join("\n");

    const mailto = `mailto:${emailAddress}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  });
}

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("menu-open");
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      document.body.classList.remove("menu-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

const modals = document.querySelectorAll(".modal");
const modalTriggers = document.querySelectorAll(".project-card[data-modal]");
const skipModalTargets = document.querySelectorAll("[data-skip-modal]");

const closeModal = (modal) => {
  if (!modal) return;
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
};

const openModal = (modal) => {
  if (!modal) return;
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
};

modalTriggers.forEach((card) => {
  card.addEventListener("click", () => {
    const modalId = card.getAttribute("data-modal");
    const modal = document.getElementById(modalId);
    openModal(modal);
  });
});

skipModalTargets.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.stopPropagation();
  });
});

modals.forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-close")) {
      closeModal(modal);
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const activeModal = document.querySelector(".modal.active");
    closeModal(activeModal);
  }
});
