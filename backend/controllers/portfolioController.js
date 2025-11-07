import Portfolio from "../models/Portfolio.js";

export const getUserPortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user._id }).populate("investments.fund");
    res.json(portfolio || { message: "Aucun portefeuille trouvé" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addInvestment = async (req, res) => {
  const { fundId, amount } = req.body;
  try {
    let portfolio = await Portfolio.findOne({ user: req.user._id });
    if (!portfolio) {
      portfolio = new Portfolio({ user: req.user._id, investments: [] });
    }
    portfolio.investments.push({ fund: fundId, amount });
    await portfolio.save();
    res.status(201).json({ message: "Investissement ajouté avec succès" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
