/* =====================================
   CONFIGURATION SUPABASE
===================================== */

const SUPABASE_URL = "https://xwoggnqcgaqvywzbqtem.supabase.co";
const SUPABASE_KEY = "sb_publishable_FUYxT2BybyhKCC-CcQRcfQ_7WxgMGxK";

let supabaseClient = null;

 if (
  window.supabase &&
  SUPABASE_URL.startsWith("https://") &&
  SUPABASE_KEY.startsWith("sb_publishable_")
) {
  supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );
}

/* =====================================
   ELEMENTS ET OUTILS
===================================== */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

function showMessage(message) {
  const toast = $("#toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showMessage.timer);
  showMessage.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

/* =====================================
   RESEAUX SOCIAUX
===================================== */

const networks = [
  { name: "Instagram", icon: "📸", description: "Photos et vidéos" },
  { name: "Facebook", icon: "📘", description: "Communauté et actualités" },
  { name: "Signal", icon: "💬", description: "Messagerie privée" },
  { name: "Telegram", icon: "✈️", description: "Messages et groupes" },
  { name: "Discord", icon: "🎮", description: "Communautés" },
  { name: "WhatsApp", icon: "📱", description: "Messagerie" },
  { name: "Treebal", icon: "🌿", description: "Messagerie responsable" }
];

function createNetworkCards(container) {
  if (!container) return;

  container.innerHTML = networks.map((network) => `
    <article class="network-card" data-search="${network.name.toLowerCase()}">
      <div class="network-icon">${network.icon}</div>
      <div class="network-info">
        <strong>${network.name}</strong>
        <small>${network.description}</small>
      </div>
      <button class="network-button" data-network="${network.name}">
        Configurer
      </button>
    </article>
  `).join("");
}

createNetworkCards($("#networksGrid"));
createNetworkCards($("#allNetworks"));

/* =====================================
   NAVIGATION
===================================== */

const pageNames = {
  home: "Accueil",
  messages: "Messagerie",
  networks: "Réseaux sociaux",
  posts: "Publications",
  stats: "Statistiques",
  notifications: "Notifications",
  settings: "Paramètres"
};

function navigateTo(page) {
  if (!pageNames[page]) return;

  $$(".page-section").forEach((section) => {
    section.classList.toggle("active", section.id === page);
  });

  $$(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.page === page);
  });

  $("#pageTitle").textContent =
    page === "home" ? "Tableau de bord" : pageNames[page];

  $("#currentPage").textContent = pageNames[page];

  document.title = pageNames[page] + " — MultiSocial";

  $("#sidebar").classList.remove("open");

  history.replaceState(null, "", "#" + page);
}

$$(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navigateTo(link.dataset.page);
  });
});

$$("[data-go]").forEach((button) => {
  button.addEventListener("click", () => {
    navigateTo(button.dataset.go);
  });
});

const initialPage = location.hash.replace("#", "");

if (pageNames[initialPage]) {
  navigateTo(initialPage);
}

/* =====================================
   BOUTONS DES RESEAUX
===================================== */

document.addEventListener("click", (event) => {
  const button = event.target.closest(".network-button");

  if (!button) return;

  const name = button.dataset.network;

  showMessage(
    name + " : la connexion officielle sera ajoutée dans une prochaine étape."
  );
});

/* =====================================
   RECHERCHE
===================================== */

$("#searchInput").addEventListener("input", (event) => {
  const search = event.target.value.toLowerCase().trim();

  $$(".network-card").forEach((card) => {
    const matches = card.dataset.search.includes(search);
    card.style.display = matches ? "flex" : "none";
  });
});

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    $("#searchInput").focus();
  }

  if (event.key === "Escape") {
    closeAuth();
  }
});

/* =====================================
   MENU MOBILE
===================================== */

$("#menuToggle").addEventListener("click", () => {
  $("#sidebar").classList.toggle("open");
});

/* =====================================
   NOTIFICATIONS ET PRO
===================================== */

$("#topNotifications").addEventListener("click", () => {
  navigateTo("notifications");
});

$("#proButton").addEventListener("click", () => {
  showMessage("La formule Pro sera disponible prochainement.");
});

/* =====================================
   FENETRE CONNEXION / INSCRIPTION
===================================== */

const authPanel = $("#authPanel");
const authForm = $("#authForm");
const authFeedback = $("#authFeedback");
const authSubmit = $("#authSubmit");
const authLogout = $("#authLogout");

let authMode = "login";

function openAuth() {
  authPanel.hidden = false;
  authFeedback.textContent = "";
}

function closeAuth() {
  authPanel.hidden = true;
}

const authButton = $("#authButton");
if (authButton) authButton.addEventListener("click", openAuth);
$("#topAvatar").addEventListener("click", openAuth);
$("#profileMenu").addEventListener("click", openAuth);
$("#settingsAuth").addEventListener("click", openAuth);
$("#authClose").addEventListener("click", closeAuth);

authPanel.addEventListener("click", (event) => {
  if (event.target === authPanel) {
    closeAuth();
  }
});

/* Changement entre connexion et inscription */

$$(".auth-mode").forEach((button) => {
  button.addEventListener("click", () => {
    authMode = button.dataset.mode;

    $$(".auth-mode").forEach((item) => {
      item.classList.toggle("active", item === button);
    });

    authSubmit.textContent =
      authMode === "login" ? "Se connecter" : "Créer mon compte";

    authFeedback.textContent = "";
  });
});

/* =====================================
   AFFICHAGE DU COMPTE
===================================== */

async function updateProfile(user) {
  const connected = Boolean(user);

  const profileName = $("#profileName");
  const profileStatus = $("#profileStatus");
  const profileAvatar = $("#profileAvatar");
  const topAvatar = $("#topAvatar");
  const settingsAccount = $("#settingsAccount");
  const authButton = $("#authButton");
  const profilePanel = $("#profilePanel");

  if (!connected) {
     const dashboardUsername = $("#dashboardUsername");

if (dashboardUsername) {
  dashboardUsername.textContent = "Mon compte";
}
    if (profileName) profileName.textContent = "Mon compte";
    if (profileStatus) profileStatus.textContent = "Non connecté";
    if (profileAvatar) profileAvatar.textContent = "U";
    if (topAvatar) topAvatar.textContent = "U";
    if (settingsAccount) settingsAccount.textContent = "Tu n'es pas connecté.";
    if (authLogout) authLogout.hidden = true;
    if (authForm) authForm.hidden = false;
    if (authButton) authButton.textContent = "Connexion";
    if (profilePanel) profilePanel.hidden = true;
    return;
  }

  if (profileName) profileName.textContent = user.email;
  if (profileStatus) profileStatus.textContent = "Connecté";
  if (settingsAccount) settingsAccount.textContent = "Connecté avec : " + user.email;
  if (authLogout) authLogout.hidden = false;
  if (authForm) authForm.hidden = true;
  if (authButton) authButton.textContent = "Mon compte";
  if (profilePanel) profilePanel.hidden = false;

  const { data, error } = await supabaseClient
    .from("profiles")
    .select("username, avatar_url")
    .eq("id", user.id)
    .maybeSingle();

  if (error) {
    console.error("Erreur profil :", error.message);
    return;
  }

  const username = data?.username || user.email;
  if (profileName) profileName.textContent = username;
   const dashboardUsername = $("#dashboardUsername");

if (dashboardUsername) {
  dashboardUsername.textContent = username;
}

  const usernameInput = $("#profileUsername");
  const avatarInput = $("#profileAvatarUrl");

  if (usernameInput) usernameInput.value = data?.username || "";
  if (avatarInput) avatarInput.value = data?.avatar_url || "";
}
/* =====================================
   INSCRIPTION ET CONNEXION
===================================== */

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = $("#authEmail").value.trim();
  const password = $("#authPassword").value;

  if (!supabaseClient) {
    authFeedback.textContent =
      "Supabase n'est pas encore configuré. Vérifie les deux clés dans script.js.";
    return;
  }

  authSubmit.disabled = true;
  authSubmit.textContent = "Chargement...";
  authFeedback.textContent = "";

  try {
    let result;

    if (authMode === "signup") {
     result = await supabaseClient.auth.signUp({
  email: email,
  password: password,
  options: {
    emailRedirectTo: "https://goldonix.github.io/MultiSocial/"
  }
});
    } else {
      result = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
      });
    }

    if (result.error) {
      throw result.error;
    }

    if (authMode === "signup" && !result.data.session) {
      authFeedback.textContent =
        "Compte créé ! Vérifie tes e-mails si une confirmation est demandée.";
      return;
    }

    updateProfile(result.data.user);
    authFeedback.textContent = "Connexion réussie !";

    showMessage(
      authMode === "login"
        ? "Bienvenue sur MultiSocial !"
        : "Ton compte a été créé !"
    );

    setTimeout(closeAuth, 1000);

  } catch (error) {
    authFeedback.textContent =
      error.message || "Une erreur est survenue.";
  } finally {
    authSubmit.disabled = false;
    authSubmit.textContent =
      authMode === "login" ? "Se connecter" : "Créer mon compte";
  }
});
/* =====================================
   ENREGISTREMENT DU PROFIL
===================================== */

$("#saveProfile").addEventListener("click", async () => {
  const { data: sessionData } = await supabaseClient.auth.getSession();
  const user = sessionData.session?.user;

  if (!user) {
    $("#profileFeedback").textContent = "Connecte-toi d'abord.";
    return;
  }

  const username = $("#profileUsername").value.trim();
  const avatarUrl = $("#profileAvatarUrl").value.trim();

  if (!username) {
    $("#profileFeedback").textContent = "Entre un pseudo.";
    return;
  }

  const { error } = await supabaseClient
    .from("profiles")
    .update({
      username: username,
      avatar_url: avatarUrl || null
    })
    .eq("id", user.id);

  if (error) {
    $("#profileFeedback").textContent = error.message;
    return;
  }

  $("#profileName").textContent = username;
  $("#profileFeedback").textContent = "Profil enregistré !";
  showMessage("Ton profil a été mis à jour !");
});
/* =====================================
   DECONNEXION
===================================== */

authLogout.addEventListener("click", async () => {
  if (!supabaseClient) return;

  const { error } = await supabaseClient.auth.signOut();

  if (error) {
    authFeedback.textContent = error.message;
    return;
  }

  updateProfile(null);
  closeAuth();
  showMessage("Tu es déconnecté.");
});

/* =====================================
   RECUPERATION DE LA SESSION
===================================== */

async function initializeAuth() {
  if (!supabaseClient) {
    updateProfile(null);
    return;
  }

  const { data, error } = await supabaseClient.auth.getSession();

  if (error) {
    console.error("Erreur Supabase :", error.message);
    updateProfile(null);
    return;
  }

  updateProfile(data.session?.user || null);

  supabaseClient.auth.onAuthStateChange((_event, session) => {
    updateProfile(session?.user || null);
  });
}

initializeAuth();

/* =====================================
   BROUILLONS DE PUBLICATIONS
===================================== */

const drafts = [];

$("#savePost").addEventListener("click", () => {
  const text = $("#postText").value.trim();

  if (!text) {
    $("#postFeedback").textContent =
      "Écris quelque chose avant d'enregistrer.";
    return;
  }

  drafts.push(text);

  $("#postText").value = "";
  $("#postFeedback").textContent = "Brouillon enregistré !";

  $("#draftList").innerHTML = drafts.map((draft, index) => `
    <div class="draft-item">
      <strong>Brouillon ${index + 1}</strong>
      <p>${escapeHTML(draft)}</p>
    </div>
  `).join("");
});

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

/* =====================================
   FIN
===================================== */

console.log("MultiSocial est chargé correctement !");
