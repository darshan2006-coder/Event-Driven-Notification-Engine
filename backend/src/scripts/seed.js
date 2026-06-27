const sequelize = require("../config/db");

const {
  User,
  UserPreference,
  NotificationTemplate
} = require("../models");

async function seed() {
  try {
    await sequelize.sync();

    const user = await User.create({
      fullName: "Darshan R",
      email: "darshan@example.com",
      phone: "9876543210",
      language: "en",
      timezone: "Asia/Kolkata"
    });

    await UserPreference.create({
      UserId: user.id,
      smsEnabled: true,
      emailEnabled: true,
      pushEnabled: true,
      whatsappEnabled: false,
      dailyLimit: 10
    });

    await NotificationTemplate.create({
      eventType: "TRANSACTION_DEBIT",
      language: "en",
      subject: "Debit Alert",
      body: "Hello {{name}}, ₹{{amount}} has been debited from your account."
    });

    console.log("✅ Seed data inserted successfully");
    process.exit(0);

  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

seed();