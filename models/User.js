// models/User.js — Schéma et Modèle Mongoose

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // Nom obligatoire
    name: {
      type: String,
      required: [true, "Le nom est obligatoire"],
      trim: true,
    },
    // Email obligatoire et unique
    email: {
      type: String,
      required: [true, "L'email est obligatoire"],
      unique: true,
      trim: true,
      lowercase: true,
    },
    // Âge optionnel
    age: {
      type: Number,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);