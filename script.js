// simulateur de prix
const formule = document.getElementById("formule");
const duree = document.getElementById("duree");
const etudiant = document.getElementById("etudiant");
const prixMois = document.getElementById("prix-mois");
const prixTotal = document.getElementById("prix-total");
const economie = document.getElementById("economie");

const REMISES_DUREE = { 1: 0, 6: 0.05, 12: 0.10 }; // -5% sur 6 mois, -10% sur 12 mois
const REMISE_ETUDIANT = 0.15;
const FRAIS_INSCRIPTION = 30; // offerts sur 12 mois

function enEuros(nombre) {
  return nombre.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
}

function calculer() {
  const prixDeBase = parseFloat(formule.value);
  const nbMois = parseInt(duree.value);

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

formule.addEventListener("change", calculer);
duree.addEventListener("change", calculer);
etudiant.addEventListener("change", calculer);
calculer();
