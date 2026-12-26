
const express = require("express");
const cors = require("cors");

const app = express();

let taches = require("./donnees");

app.use(cors());
app.use(express.json());

// Vérifier les données d'une tâche
function validerTache(data) {
  return (
    typeof data.titre === "string" &&
    data.titre.trim() !== "" &&
    typeof data.categorie === "string" &&
    data.categorie.trim() !== "" &&
    data.dateEcheance &&
    !Number.isNaN(Date.parse(data.dateEcheance)) &&
    ["Haute", "Moyenne", "Basse"].includes(data.priorite) &&
    ["a_faire", "en_cours", "terminee"].includes(data.statut)
  );
}

// Route d'accueil
app.get("/", (req, res) => {
  res.json({
    message: "Bienvenue sur l'API CampusPlanner"
  });
});

// Récupérer toutes les tâches
app.get("/taches", (req, res) => {
  res.json(taches);
});

// Récupérer une tâche par ID
app.get("/taches/:id", (req, res) => {
  const tache = taches.find(
    t => t.id === req.params.id
  );

  if (!tache) {
    return res.status(404).json({
      message: "Tâche introuvable"
    });
  }

  res.json(tache);
});

// Ajouter une tâche
app.post("/taches", (req, res) => {
  if (!validerTache(req.body)) {
    return res.status(400).json({
      message: "Données invalides ou champs obligatoires manquants"
    });
  }

  const nouvelleTache = {
    ...req.body,
    id: Date.now().toString()
  };

  taches.push(nouvelleTache);

  res.status(201).json(nouvelleTache);
});

// Modifier une tâche
app.put("/taches/:id", (req, res) => {
  const index = taches.findIndex(
    t => t.id === req.params.id
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Tâche introuvable"
    });
  }

  const tacheModifiee = {
    ...taches[index],
    ...req.body,
    id: req.params.id
  };

  if (!validerTache(tacheModifiee)) {
    return res.status(400).json({
      message: "Données invalides"
    });
  }

  taches[index] = tacheModifiee;

  res.json(taches[index]);
});

// Supprimer une tâche
app.delete("/taches/:id", (req, res) => {
  const existe = taches.some(
    t => t.id === req.params.id
  );

  if (!existe) {
    return res.status(404).json({
      message: "Tâche introuvable"
    });
  }

  taches = taches.filter(
    t => t.id !== req.params.id
  );

  res.json({
    message: "Tâche supprimée avec succès"
  });
});

// Démarrer le serveur
const PORT = 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Serveur CampusPlanner démarré sur le port ${PORT}`);
});
