document.addEventListener("DOMContentLoaded", function () {
  var bouton = document.getElementById("btnRecherche");
  var boutonReset = document.getElementById("btnReset");
  var message = document.getElementById("message");
  var zoneResultats = document.getElementById("resultats");
  var apiUrl = document.getElementById("apiUrl");
  var categorie = document.getElementById("categorie");
  var sousCategorie = document.getElementById("sousCategorie");
  var publicCible = document.getElementById("public");

  function construireUrl() {
    var baseUrl = apiUrl.value.trim();
    var params = new URLSearchParams();

    if (categorie.value) {
      params.append("categorie", categorie.value);
    }
    if (sousCategorie.value.trim()) {
      params.append("sous_categorie", sousCategorie.value.trim());
    }
    if (publicCible.value) {
      params.append("public", publicCible.value);
    }

    if (params.toString()) {
      return baseUrl + "?" + params.toString();
    }
    return baseUrl;
  }

  function afficherResultats(donnees) {
    zoneResultats.innerHTML = "";

    if (!donnees || donnees.length === 0) {
      message.textContent = "Aucune recommandation trouvée.";
      message.style.color = "#b26a00";
      return;
    }

    message.textContent = donnees.length + " recommandation(s) trouvée(s).";
    message.style.color = "#2c6e49";

    for (var i = 0; i < donnees.length; i++) {
      var recommandation = donnees[i];

      var carte = document.createElement("article");
      carte.className = "carte";

      carte.innerHTML =
        "<h3>" + recommandation.titre + "</h3>" +
        "<p class='meta'><strong>ID :</strong> " + recommandation.id +
        " | <strong>Catégorie :</strong> " + recommandation.categorie +
        " | <strong>Sous-catégorie :</strong> " + recommandation.sous_categorie +
        " | <strong>Public :</strong> " + recommandation.public + "</p>" +
        "<p>" + recommandation.contenu + "</p>" +
        "<p class='meta'><strong>Source :</strong> " + recommandation.source + "</p>";

      zoneResultats.appendChild(carte);
    }
  }

  async function testerApi() {
    var url = construireUrl();
    message.textContent = "Chargement...";
    message.style.color = "#1f4f82";
    zoneResultats.innerHTML = "";

    try {
      var response = await fetch(url);

      if (!response.ok) {
        message.textContent = "Erreur HTTP : " + response.status;
        message.style.color = "#b91c1c";
        return;
      }

      var donnees = await response.json();
      afficherResultats(donnees);
    } catch (erreur) {
      message.textContent = "Erreur : impossible de contacter l'API.";
      message.style.color = "#b91c1c";
      console.error(erreur);
    }
  }

  bouton.addEventListener("click", testerApi);

  boutonReset.addEventListener("click", function () {
    categorie.value = "";
    sousCategorie.value = "";
    publicCible.value = "";
    message.textContent = "";
    zoneResultats.innerHTML = "";
  });
});
