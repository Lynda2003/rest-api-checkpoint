
// Charger les variables d'environnement depuis config/.env
require("dotenv").config({ path: "./config/.env" });

const express = require("express");
const mongoose = require("mongoose");

// Importer le modèle User
const User = require("./models/User");

// Créer l'application Express
const app = express();


// Permettre à Express de lire le JSON dans le body des requêtes
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connecté à MongoDB Atlas !"))
  .catch((err) => console.error("❌ Erreur de connexion :", err.message));

app.get("/users", async (req, res) => {
  try {
    // Récupérer tous les documents de la collection User
    const users = await User.find();

    // Répondre avec la liste des utilisateurs en JSON
    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Erreur serveur : " + err.message,
    });
  }
});


app.post("/users", async (req, res) => {
  try {
    // Récupérer les données envoyées dans le body
    const { name, email, age } = req.body;

    // Créer un nouvel utilisateur avec le modèle User
    const newUser = new User({ name, email, age });

    // Sauvegarder dans la base de données
    const savedUser = await newUser.save();

    // Répondre avec l'utilisateur créé
    res.status(201).json({
      success: true,
      message: "Utilisateur créé avec succès !",
      data: savedUser,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: "Erreur : " + err.message,
    });
  }
});

// ----------------------------------------------------------
// PUT /users/:id — Modifier un utilisateur par son ID
// ----------------------------------------------------------
app.put("/users/:id", async (req, res) => {
  try {
    // Récupérer l'ID depuis les paramètres de l'URL
    const { id } = req.params;

    // Récupérer les nouvelles données depuis le body
    const { name, email, age } = req.body;

    // Trouver et mettre à jour l'utilisateur
    // { new: true } → retourner le document mis à jour
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { name, email, age },
      { new: true, runValidators: true }
    );

    // Vérifier si l'utilisateur existe
    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "Utilisateur non trouvé",
      });
    }

    // Répondre avec l'utilisateur mis à jour
    res.status(200).json({
      success: true,
      message: "Utilisateur mis à jour avec succès !",
      data: updatedUser,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: "Erreur : " + err.message,
    });
  }
});

// ----------------------------------------------------------
// DELETE /users/:id — Supprimer un utilisateur par son ID
// ----------------------------------------------------------
app.delete("/users/:id", async (req, res) => {
  try {
    // Récupérer l'ID depuis les paramètres de l'URL
    const { id } = req.params;

    // Trouver et supprimer l'utilisateur
    const deletedUser = await User.findByIdAndDelete(id);

    // Vérifier si l'utilisateur existe
    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: "Utilisateur non trouvé",
      });
    }

    // Répondre avec un message de confirmation
    res.status(200).json({
      success: true,
      message: `Utilisateur "${deletedUser.name}" supprimé avec succès !`,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Erreur serveur : " + err.message,
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
  console.log(`\n📋 Routes disponibles :`);
  console.log(`   GET    http://localhost:${PORT}/users`);
  console.log(`   POST   http://localhost:${PORT}/users`);
  console.log(`   PUT    http://localhost:${PORT}/users/:id`);
  console.log(`   DELETE http://localhost:${PORT}/users/:id`);
});