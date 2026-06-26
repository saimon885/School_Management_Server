import { app } from "./app";
import config from "./config";
import { prisma } from "./lib/script";
const main = async () => {
  try {
    await prisma.$connect();
    console.log("connect to database");
    app.listen(config.Port, () => {
      console.log(`Example app listening on port ${config.Port}`);
    });
  } catch (error) {
    await prisma.$disconnect();
    console.log("error starting the server", error);
    process.exit(1);
  }
};

main();
