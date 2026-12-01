
/* =================================
   MULTISOCIAL - NEON EDITION
   Version 1.0.0
================================= */

const toast = document.getElementById("toast");

let toastTimer;

function showMessage(message) {
  toast.textContent = message;
  toast.classList.add("visible");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("visible");
  }, 2800);
}

/* DATE */

function updateDate() {
  const dateElement = document.getElementById("currentDate");

  dateElement.textContent = new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date());
}

updateDate();

/* NAVIGATION */

const navigationLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page-section");
const currentPage = document.getElementById("currentPage");

function navigateTo(pageName) {
  const target = document.getElementById(pageName);

  if (!target) return;

  pages.forEach(page => {
    page.classList.remove("active-page");
  });

  target.classList.add("active-page");

  navigationLinks.forEach(link => {
    link.classList.toggle(
      "active",
      link.dataset.page === pageName
    );
  });

  currentPage.textContent =
    navigationLinks.length
      ? document.querySelector(
          `.nav-link[data-page="${pageName}"]`
        )?.textContent.trim() || "Accueil"
      : "Accueil";

  document.querySelector(".sidebar").classList.remove("open");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

navigationLinks.forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();

    const pageName = link.dataset.page;

    navigateTo(pageName);

    history.replaceState(null, "", "#" + pageName);
  });
});

/* RESEAUX */

const networksGrid = document.getElementById("networksGrid");
const allNetworks = document.getElementById("allNetworks");

allNetworks.innerHTML = networksGrid.innerHTML;

function handleNetworkClick(event) {
  const button = event.target.closest(".network-button");

  if (!button) return;

  const card = button.closest(".network-card");
  const name = card.querySelector("h3").textContent;

  showMessage(
    name + " : intégration réelle à configurer prochainement."
  );
}

networksGrid.addEventListener("click", handleNetworkClick);
allNetworks.addEventListener("click", handleNetworkClick);

/* RECHERCHE */

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {
  const search = searchInput.value
    .trim()
    .toLowerCase();

  const cards = document.querySelectorAll(".network-card");

  cards.forEach(card => {
    const name = card.dataset.name.toLowerCase();

    card.style.display = name.includes(search)
      ? ""
      : "none";
  });

  if (search) {
    navigateTo("reseaux");
  }
});

/* RACCOURCI CTRL + K */

document.addEventListener("keydown", event => {
  if (
    (event.ctrlKey || event.metaKey) &&
    event.key.toLowerCase() === "k"
  ) {
    event.preventDefault();
    searchInput.focus();
  }
});

/* MENU MOBILE */

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.querySelector(".sidebar");

menuToggle.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

/* NOTIFICATIONS */

document.getElementById("notificationButton")
  .addEventListener("click", () => {
    navigateTo("notifications");
    history.replaceState(null, "", "#notifications");
  });

/* BOUTON PRO */

document.getElementById("proButton")
  .addEventListener("click", () => {
    showMessage("Les fonctionnalités Pro arrivent bientôt !");
  });

/* CHARGEMENT INITIAL */

const initialPage = window.location.hash
  .replace("#", "");

if (document.getElementById(initialPage)) {
  navigateTo(initialPage);
} else {
  navigateTo("accueil");
}

console.log("MultiSocial Neon Edition : démarré !");
