import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/api"; // استدعاء الدالة من ملف api.js

export default function Register() {
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    email: "",
    numero: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // 🔹 تحديث القيم في الفورم
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔹 عند الإرسال
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data } = await registerUser(form);

      // حفظ بيانات المستخدم في localStorage
      localStorage.setItem("userInfo", JSON.stringify(data));

      alert("✅ Compte créé avec succès !");
      navigate("/dashboard"); // توجيه المستخدم إلى لوحة التحكم
    } catch (err) {
      console.error("Erreur:", err);
      setError(err.response?.data?.message || "Erreur lors de l'inscription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4 fw-bold text-primary">
        Créer un compte InvestBox
      </h2>

      <form
        onSubmit={handleSubmit}
        className="mx-auto bg-light p-4 rounded shadow"
        style={{ maxWidth: 450 }}
      >
        {error && <div className="alert alert-danger">{error}</div>}

        <div className="mb-3">
          <label className="form-label">Nom</label>
          <input
            type="text"
            name="nom"
            className="form-control"
            value={form.nom}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Prénom</label>
          <input
            type="text"
            name="prenom"
            className="form-control"
            value={form.prenom}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Numéro de téléphone</label>
          <input
            type="tel"
            name="numero"
            className="form-control"
            value={form.numero}
            onChange={handleChange}
            required
            pattern="[0-9]{8,15}"
            title="Entrez un numéro valide (8 à 15 chiffres)"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Adresse Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-4">
          <label className="form-label">Mot de passe</label>
          <input
            type="password"
            name="password"
            className="form-control"
            value={form.password}
            onChange={handleChange}
            required
            minLength={6}
            title="Le mot de passe doit contenir au moins 6 caractères"
          />
        </div>

        <button
          className="btn btn-primary w-100"
          type="submit"
          disabled={loading}
        >
          {loading ? "Création en cours..." : "S'inscrire"}
        </button>
      </form>
    </div>
  );
}
