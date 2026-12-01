
// MULTISOCIAL - JavaScript

// Création d'une notification
function showMessage(message) {
  let toast = document.querySelector(".toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("visible");

  clearTimeout(window.toastTimer);

  window.toastTimer = setTimeout(() => {
    toast.classList.remove("visible");
  }, 2500);
}

// Navigation
const menuLinks = document.querySelectorAll("nav a");

menuLinks.forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();

    menuLinks.forEach(item => {
      item.classList.remove("active");
    });

    link.classList.add("active");

    showMessage("Section : " + link.textContent.trim());
  });
});

// Recherche des réseaux
const search = document.querySelector('input[type="search"]');
const networks = document.querySelectorAll(".network");

search.addEventListener("input", () => {
  const value = search.value.toLowerCase();

  networks.forEach(network => {
    const name = network.textContent.toLowerCase();

    network.style.display = name.includes(value)
      ? "block"
      : "none";
  });
});

// Clic sur les réseaux sociaux
networks.forEach(network => {
  network.addEventListener("click", () => {
    const name = network.textContent.trim();

    showMessage(
      name + " : connexion à configurer prochainement !"
    );
  });
});

// Raccourci Ctrl + K
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key === "k") {
    event.preventDefault();
    search.focus();
  }
});

console.log("MultiSocial est prêt !");
