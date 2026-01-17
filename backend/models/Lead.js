const mongoose = require("mongoose");

const LeadSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  stage: {
    type: String,
    enum: ["New", "Contacted", "Qualified", "Converted"],
    default: "New",
  },
  source: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Lead", LeadSchema);
