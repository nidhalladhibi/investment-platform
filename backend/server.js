import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

// Import des routes
import userRoutes from "./routes/userRoutes.js";
import fundRoutes from "./routes/fundRoutes.js";
import portfolioRoutes from "./routes/portfolioRoutes.js";

// Configuration de l'environnement
dotenv.config();

// Connexion à MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:5173", // autorise ton frontend React
  credentials: true,
}));
app.use(express.json());

// Routes principales
app.use("/api/auth", userRoutes); // ✅ changement ici (plus logique pour login/register)
app.use("/api/funds", fundRoutes);
app.use("/api/portfolio", portfolioRoutes);

// Route par défaut
app.get("/", (req, res) => {
  res.send("🚀 API InvestBox fonctionne parfaitement !");
});

// Gestion des erreurs 404
app.use((req, res) => {
  res.status(404).json({ message: "Route non trouvée ❌" });
});

// Démarrage du serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Serveur démarré sur le port ${PORT}`));
