const app = require("./app");
const sequelize = require("./config/db");
const PORT = process.env.PORT || 5000;


async function startServer() {
  try {
    const sequelize = require("./config/db");
    require("./models");
    
    await sequelize.authenticate();
    console.log("✅ PostgreSQL Connected");
    
    await sequelize.sync({ alter: true });
    console.log("✅ Database tables synchronized");

    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error("❌ Database Connection Failed");
    console.error(error.message);
  }
}

startServer();