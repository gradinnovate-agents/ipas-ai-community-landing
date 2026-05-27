const header = document.querySelector("[data-header]");
const menuButton = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");
const navLinks = document.querySelectorAll(".desktop-nav a, .mobile-nav a");
const toast = document.querySelector("[data-toast]");
const signupForm = document.querySelector("[data-google-form]");
const stickyCta = document.querySelector(".mobile-sticky-cta");

const showToast = (message) => {
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 4200);
};

const setHeaderState = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
  stickyCta?.classList.toggle("is-visible", window.scrollY > 420);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  mobileMenu.hidden = isOpen;
  document.body.classList.toggle("menu-open", !isOpen);
});

mobileMenu?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    menuButton.setAttribute("aria-expanded", "false");
    mobileMenu.hidden = true;
    document.body.classList.remove("menu-open");
  }
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    navLinks.forEach((link) => {
      const isCurrent = link.getAttribute("href") === `#${visible.target.id}`;
      link.classList.toggle("is-active", isCurrent);
    });
  },
  { rootMargin: "-28% 0px -58% 0px", threshold: [0.08, 0.18, 0.32] },
);

["materials", "workflow", "review", "faq"].forEach((id) => {
  const section = document.getElementById(id);
  if (section) sectionObserver.observe(section);
});

let toastTimer;

signupForm?.addEventListener("submit", async (event) => {
  const successMessage = signupForm.querySelector("[data-form-success]");
  const submitButton = signupForm.querySelector('button[type="submit"]');

  submitButton.disabled = true;
  submitButton.textContent = "送出中...";

  window.setTimeout(() => {
    signupForm.reset();
    if (successMessage) {
      successMessage.hidden = false;
      successMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    showToast("已送出登記。下方已顯示後續指引。");
    submitButton.disabled = false;
    submitButton.textContent = "送出登記";
  }, 900);
});

document.querySelectorAll(".accordion details").forEach((details) => {
  details.addEventListener("toggle", () => {
    if (!details.open) return;

    document.querySelectorAll(".accordion details").forEach((other) => {
      if (other !== details) other.open = false;
    });
  });
});
