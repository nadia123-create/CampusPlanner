const express = require("express");
const cors = require("cors");

const app = express();

let taches = require("./donnees");

app.use(cors());
app.use(express.json());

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

app.post("/taches", (req, res) => {

  const nouvelleTache = {
    id: Date.now().toString(),
    ...req.body
  };

  taches.push(nouvelleTache);

  res.status(201).json(nouvelleTache);
});

app.put("/taches/:id", (req, res) => {

  const index = taches.findIndex(
    t => t.id === req.params.id
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Tâche introuvable"
    });
  }

  taches[index] = {
    ...taches[index],
    ...req.body,
    id: req.params.id
  };

  res.json(taches[index]);
});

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

const PORT = 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});
