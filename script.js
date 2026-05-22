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
  event.preventDefault();

  const action = signupForm.dataset.formAction;
  const entryName = signupForm.dataset.entryName;
  const entryEmail = signupForm.dataset.entryEmail;
  const entryScope = signupForm.dataset.entryScope;
  const entryBackground = signupForm.dataset.entryBackground;
  const entryCredit = signupForm.dataset.entryCredit;

  const values = new FormData(signupForm);
  const config = [action, entryName, entryEmail, entryScope, entryBackground, entryCredit];
  const successMessage = signupForm.querySelector("[data-form-success]");

  if (config.some((value) => !value || value.includes("REPLACE_"))) {
    showToast("登記表尚未設定，請先完成表單連線。");
    return;
  }

  const googleFormData = new FormData();
  googleFormData.append(entryName, values.get("name"));
  googleFormData.append(entryEmail, values.get("email"));
  googleFormData.append(entryScope, values.get("scope"));
  googleFormData.append(entryBackground, values.get("background") || "");
  googleFormData.append(entryCredit, values.get("credit"));

  const submitButton = signupForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = "送出中...";

  try {
    await fetch(action, {
      method: "POST",
      mode: "no-cors",
      body: googleFormData,
    });
    signupForm.reset();
    if (successMessage) {
      successMessage.hidden = false;
      successMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    showToast("已送出登記。下方已顯示後續指引。");
  } catch {
    showToast("送出失敗，請稍後再試。");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "送出登記";
  }
});

document.querySelectorAll(".accordion details").forEach((details) => {
  details.addEventListener("toggle", () => {
    if (!details.open) return;

    document.querySelectorAll(".accordion details").forEach((other) => {
      if (other !== details) other.open = false;
    });
  });
});
