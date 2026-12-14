const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navContent = document.querySelector(".nav-content");

if (header && menuToggle && navContent) {
    menuToggle.addEventListener("click", () => {
        const isOpen = header.dataset.navOpen !== "true";
        header.dataset.navOpen = String(isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.querySelector(".menu-toggle-label").textContent = isOpen ? "Close" : "Menu";
    });

    navContent.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            header.dataset.navOpen = "false";
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.querySelector(".menu-toggle-label").textContent = "Menu";
        });
    });
}

const viewButtons = document.querySelectorAll("[data-view-button]");
const viewCopy = document.querySelectorAll("[data-view-copy]");

function setView(view) {
    viewButtons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.viewButton === view));
    });
    viewCopy.forEach((element) => {
        element.hidden = element.dataset.viewCopy !== view;
    });
}

viewButtons.forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.viewButton));
});

setView("executive");

const emailAddress = "vc368@njit.edu";
const copyStatusElements = document.querySelectorAll("[data-copy-status]");

async function copyEmail() {
    try {
        await navigator.clipboard.writeText(emailAddress);
        copyStatusElements.forEach((element) => {
            element.textContent = "Email copied to clipboard.";
        });
    } catch (error) {
        console.error("Could not copy the contact email.", error);
        copyStatusElements.forEach((element) => {
            element.textContent = `Copy unavailable. Email: ${emailAddress}`;
        });
    }
}

document.querySelectorAll("[data-copy-email]").forEach((button) => {
    button.addEventListener("click", copyEmail);
});

const revealItems = document.querySelectorAll("[data-reveal]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
    document.documentElement.classList.add("has-reveal");
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealItems.forEach((element) => revealObserver.observe(element));
} else {
    revealItems.forEach((element) => element.classList.add("is-visible"));
}
