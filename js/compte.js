// Modification de compte : vérifie la confirmation du mot de passe
// Création d'emplois : le bouton "modifier" remplit le formulaire avec le titre de l'offre
document.addEventListener("DOMContentLoaded", () => {
  const compte = document.getElementById("formCompte");
  if (compte) {
    compte.addEventListener("submit", (e) => {
      const mdp = compte.elements["mot_de_passe"], conf = compte.elements["confirmation"];
      conf.setCustomValidity(mdp.value !== conf.value ? "Les mots de passe ne correspondent pas." : "");
      if (!compte.checkValidity()) { e.preventDefault(); compte.reportValidity(); }
    });
  }
  document.querySelectorAll("[data-modifier]").forEach((b) => {
    b.addEventListener("click", () => {
      const f = document.querySelector("form[action='creer_emploi.php']");
      f.elements["titre"].value = b.dataset.modifier;
      document.getElementById("titreForm").textContent = "Modifier l'offre";
      f.scrollIntoView({ behavior: "smooth" });
    });
  });
});
