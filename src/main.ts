import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";

async function start() {
  const PORT = process.env.PORT || 5001;
  const app = await NestFactory.create(AppModule);

  await app.listen(PORT, () => console.log(`Сервак на ${PORT} порте`));
}

start();
