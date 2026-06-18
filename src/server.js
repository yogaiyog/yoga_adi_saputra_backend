require("dotenv").config();

const app = require("./app");
const prisma = require("./lib/prisma");

const port = Number(process.env.PORT) || 3001;

async function startServer() {
  try {
    await prisma.$connect();

    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Failed to start server", error);
    process.exit(1);
  }
}

startServer();
