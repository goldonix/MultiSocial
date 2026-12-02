const SUPABASE_URL = "https://xwoggnqcgaqvywzbqtem.supabase.co/rest/v1/";
const SUPABASE_KEY = "sb_publishable_FUYxT2BybyhKCC-CcQRcfQ_7WxgMGxK";
/* =================================
   MULTISOCIAL - NEON EDITION
   Version 2.0.0 - Supabase
================================= */

/* CONFIGURATION SUPABASE */

const SUPABASE_URL = "COLLE_TON_API_URL_ICI";
const SUPABASE_KEY = "COLLE_TA_PUBLISHABLE_KEY_ICI";

let supabaseClient = null;

if (
  window.supabase &&
  SUPABASE_URL !== "COLLE_TON_API_URL_ICI" &&
  SUPABASE_KEY !== "COLLE_TA_PUBLISHABLE_KEY_ICI"
) {
  supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );
}

/* NOTIFICATIONS */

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
    document.querySelector(
      `.nav-link[data-page="${pageName}"]`
    )?.textContent.trim() || "Accueil";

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
  const search = searchInput.value.trim().toLowerCase();
  const cards = document.querySelectorAll(".network-card");

  cards.forEach(card => {
    const name = card.dataset.name.toLowerCase();

    card.style.display = name.includes(search) ? "" : "none";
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

/* COMPTE UTILISATEUR */

const authPanel = document.getElementById("authPanel");
const authButton = document.getElementById("authButton");
const authClose = document.getElementById("authClose");
const authForm = document.getElementById("authForm");
const authEmail = document.getElementById("authEmail");
const authPassword = document.getElementById("authPassword");
const authSubmit = document.getElementById("authSubmit");
const authFeedback = document.getElementById("authFeedback");
const authLogout = document.getElementById("authLogout");
const authModes = document.querySelectorAll(".auth-mode");

const profileName = document.getElementById("profileName");
const profileStatus = document.getElementById("profileStatus");
const profileAvatar = document.getElementById("profileAvatar");

let authMode = "login";
let currentUser = null;

function openAuthPanel() {
  authPanel.hidden = false;
}

function closeAuthPanel() {
  authPanel.hidden = true;
}

authButton.addEventListener("click", () => {
  openAuthPanel();
});

authClose.addEventListener("click", closeAuthPanel);

authPanel.addEventListener("click", event => {
  if (event.target === authPanel) {
    closeAuthPanel();
  }
});

function setAuthMode(mode) {
  authMode = mode;

  authModes.forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.mode === mode
    );
  });

  authFeedback.textContent = "";

  authForm.hidden = false;
  authModes.forEach(button => button.hidden = false);
  authLogout.hidden = true;

  if (mode === "login") {
    authSubmit.textContent = "Se connecter";
    authPassword.autocomplete = "current-password";
  } else {
    authSubmit.textContent = "Créer mon compte";
    authPassword.autocomplete = "new-password";
  }
}

authModes.forEach(button => {
  button.addEventListener("click", () => {
    setAuthMode(button.dataset.mode);
  });
});

function updateUserInterface(user) {
  currentUser = user;

  if (user) {
    const email = user.email || "Utilisateur";

    profileName.textContent = email;
    profileStatus.textContent = "Connecté";
    profileAvatar.textContent = email.charAt(0).toUpperCase();

    authButton.textContent = "Mon compte";
    authFeedback.textContent = "Connecté avec : " + email;

    authForm.hidden = true;
    authModes.forEach(button => button.hidden = true);
    authLogout.hidden = false;
  } else {
    profileName.textContent = "Mon compte";
    profileStatus.textContent = "Non connecté";
    profileAvatar.textContent = "U";

    authButton.textContent = "Mon compte";

    authForm.hidden = false;
    authModes.forEach(button => button.hidden = false);
    authLogout.hidden = true;

    setAuthMode("login");
  }
}

/* INSCRIPTION ET CONNEXION */

authForm.addEventListener("submit", async event => {
  event.preventDefault();

  if (!supabaseClient) {
    authFeedback.textContent =
      "Configuration Supabase manquante. Vérifie l'API URL et la Publishable key dans script.js.";
    return;
  }

  const email = authEmail.value.trim();
  const password = authPassword.value;

  authSubmit.disabled = true;
  authSubmit.textContent = "Patiente...";

  authFeedback.textContent = "";

  try {
    let result;

    if (authMode === "signup") {
      result = await supabaseClient.auth.signUp({
        email: email,
        password: password,
        options: {
          emailRedirectTo: window.location.origin
        }
      });

      if (result.error) {
        throw result.error;
      }

      if (result.data.session) {
        authFeedback.textContent = "Ton compte est créé et tu es connecté !";
        showMessage("Bienvenue sur MultiSocial !");
      } else {
        authFeedback.textContent =
          "Compte créé ! Vérifie ta boîte mail pour confirmer ton adresse.";
      }

    } else {
      result = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
      });

      if (result.error) {
        throw result.error;
      }

      authFeedback.textContent = "Connexion réussie !";
      showMessage("Bienvenue sur MultiSocial !");
    }

  } catch (error) {
    authFeedback.textContent =
      error.message || "Une erreur est survenue.";
  } finally {
    authSubmit.disabled = false;
    authSubmit.textContent =
      authMode === "login" ? "Se connecter" : "Créer mon compte";
  }
});

/* DECONNEXION */

authLogout.addEventListener("click", async () => {
  if (!supabaseClient) return;

  authLogout.disabled = true;

  const { error } = await supabaseClient.auth.signOut();

  authLogout.disabled = false;

  if (error) {
    authFeedback.textContent = error.message;
    return;
  }

  updateUserInterface(null);
  authFeedback.textContent = "Tu es déconnecté.";
  showMessage("Déconnexion réussie.");
});

/* VERIFICATION DE LA SESSION */

async function initializeAuth() {
  if (!supabaseClient) {
    authFeedback.textContent =
      "Ajoute tes informations Supabase dans script.js pour activer les comptes.";
    return;
  }

  const { data, error } = await supabaseClient.auth.getSession();

  if (error) {
    authFeedback.textContent = error.message;
    return;
  }

  updateUserInterface(data.session?.user || null);

  supabaseClient.auth.onAuthStateChange((_event, session) => {
    updateUserInterface(session?.user || null);
  });
}

initializeAuth();

/* CHARGEMENT INITIAL */

const initialPage = window.location.hash.replace("#", "");

if (document.getElementById(initialPage)) {
  navigateTo(initialPage);
} else {
  navigateTo("accueil");
}

console.log("MultiSocial Neon Edition : démarré !");
