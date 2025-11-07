import Fund from "../models/Fund.js";

export const getFunds = async (req, res) => {
  const funds = await Fund.find();
  res.json(funds);
};

export const createFund = async (req, res) => {
  try {
    const { name, description, riskLevel, performance } = req.body;
    const fund = await Fund.create({
      name,
      description,
      riskLevel,
      performance,
      createdBy: req.user._id
    });
    res.status(201).json(fund);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
