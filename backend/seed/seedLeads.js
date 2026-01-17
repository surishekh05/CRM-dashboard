require("dotenv").config();
const mongoose = require("mongoose");
const { faker } = require("@faker-js/faker");
const Lead = require("../models/Lead");

mongoose.connect(process.env.MONGO_URI);

const stages = ["New", "Contacted", "Qualified", "Converted"];

const seedLeads = async () => {
  try {
    await Lead.deleteMany();

    const leads = Array.from({ length: 500 }).map(() => ({
      name: faker.person.fullName(),
      email: faker.internet.email(),
      phone: faker.phone.number(),
      stage: stages[Math.floor(Math.random() * stages.length)],
      source: faker.company.name(),
    }));

    await Lead.insertMany(leads);

    console.log("✅ 500 Dummy Leads Seeded Successfully");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding Error:", error);
    process.exit(1);
  }
};

seedLeads();
