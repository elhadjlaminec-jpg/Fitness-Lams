// Simulateur de prix PulseFit
// 1. On récupère les éléments de la page dont on a besoin
const formule = document.getElementById("formule");
const duree = document.getElementById("duree");
const etudiant = document.getElementById("etudiant");
const prixMois = document.getElementById("prix-mois");
const prixTotal = document.getElementById("prix-total");
const economie = document.getElementById("economie");

// 2. Les règles de calcul
const REMISES_DUREE = { 1: 0, 6: 0.05, 12: 0.10 }; // 5 % pour 6 mois, 10 % pour 12 mois
const REMISE_ETUDIANT = 0.15;                      // 15 % en plus pour les étudiants
const FRAIS_INSCRIPTION = 30;                      // offerts si engagement 12 mois

// Affiche un nombre au format français : 34.99 -> "34,99 €"
function enEuros(nombre) {
  return nombre.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
}

// 3. La fonction qui fait le calcul et met à jour la page
function calculer() {
  const prixDeBase = parseFloat(formule.value); // prix mensuel de la formule
  const nbMois = parseInt(duree.value);         // 1, 6 ou 12

  let prix = prixDeBase * (1 - REMISES_DUREE[nbMois]);
  if (etudiant.checked) {
    prix = prix * (1 - REMISE_ETUDIANT);
  }

  const frais = nbMois === 12 ? 0 : FRAIS_INSCRIPTION;
  const total = prix * nbMois + frais;
  const totalSansRemise = prixDeBase * nbMois + FRAIS_INSCRIPTION;

  prixMois.textContent = enEuros(prix);
  prixTotal.textContent = enEuros(total) + (frais ? " (dont 30 € de frais)" : " (frais offerts)");

  const gain = totalSansRemise - total;
  economie.textContent = gain > 0 ? "Tu économises " + enEuros(gain) + " !" : "";
}

// 4. On recalcule à chaque changement, et une première fois au chargement
formule.addEventListener("change", calculer);
duree.addEventListener("change", calculer);
etudiant.addEventListener("change", calculer);
calculer();
