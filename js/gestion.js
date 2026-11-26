// Gestion des utilisateurs et services : recherche, tri, fenêtres d'ajout / modification / suppression
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-recherche]").forEach((input) => {
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      document.querySelectorAll(input.dataset.recherche + " tbody tr").forEach((l) => {
        l.hidden = !l.textContent.toLowerCase().includes(q);
      });
    });
  });

  document.querySelectorAll("th[data-tri]").forEach((th) => {
    th.addEventListener("click", () => {
      const table = th.closest("table"), i = th.cellIndex;
      const sens = th.dataset.sens === "asc" ? "desc" : "asc";
      table.querySelectorAll("th").forEach((h) => delete h.dataset.sens);
      th.dataset.sens = sens;
      [...table.tBodies[0].rows]
        .sort((a, b) => a.cells[i].textContent.localeCompare(b.cells[i].textContent, "fr", { numeric: true }) * (sens === "asc" ? 1 : -1))
        .forEach((l) => table.tBodies[0].appendChild(l));
    });
  });

  const modalCompte = document.getElementById("modalCompte");
  modalCompte.addEventListener("show.bs.modal", (e) => {
    const d = e.relatedTarget.dataset, f = modalCompte.querySelector("form");
    const edition = d.mode === "edit", service = d.type === "service";
    const noms = { client: "un client", service: "un service", admin: "un administrateur" };
    f.reset();
    modalCompte.querySelector(".modal-title").textContent = (edition ? "Modifier " : "Ajouter ") + noms[d.type];
    f.elements["type_objet"].value = d.type;
    f.elements["id_objet"].value = d.id || "";
    f.elements["nom"].value = d.nom || "";
    f.elements["prenom"].value = d.prenom || "";
    f.elements["email"].value = d.email || "";
    f.elements["role"].value = d.role || { client: "Client", service: "Service", admin: "Administrateur" }[d.type];
    modalCompte.querySelector("[data-lib=nom]").textContent = service ? "Nom du service" : "Nom";
    modalCompte.querySelector("[data-lib=prenom]").textContent = service ? "Responsable" : "Prénom";
    const mdp = modalCompte.querySelector("[data-champ=mdp]");
    mdp.hidden = service;
    f.elements["mot_de_passe"].required = !edition && !service;
  });

  const modalSuppr = document.getElementById("modalSuppr");
  modalSuppr.addEventListener("show.bs.modal", (e) => {
    const d = e.relatedTarget.dataset, f = modalSuppr.querySelector("form");
    f.elements["type_objet"].value = d.type;
    f.elements["id_objet"].value = d.id;
    modalSuppr.querySelector("[data-nom]").textContent = d.nom + (d.prenom && d.type !== "service" ? " " + d.prenom : "");
  });
});
