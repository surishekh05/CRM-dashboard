const Lead = require("../models/Lead");

const getLeads = async (req, res) => {
  try {
    const {
      search = "",
      stage,
      sortBy = "createdAt",
      order = "desc",
      page = 1,
      limit = 10,
    } = req.query;

    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    if (stage) query.stage = stage;

    const sortOptions = {
      [sortBy]: order === "asc" ? 1 : -1,
    };

    const total = await Lead.countDocuments(query);
    const pages = Math.ceil(total / limit);

    const leads = await Lead.find(query)
      .sort(sortOptions)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({
      total,
      page: Number(page),
      pages,
      limit: Number(limit),
      leads,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

const getLeadById = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    res.json(lead);
  } catch {
    res.status(404).json({ message: "Lead not found" });
  }
};

module.exports = {
  getLeads,
  getLeadById,
};
