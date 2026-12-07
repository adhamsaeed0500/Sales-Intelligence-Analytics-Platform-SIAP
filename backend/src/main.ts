import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { AppModule } from "./app.module.js";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle("SIAP API")
    .setDescription("Sales Intelligence & Analytics Platform API")
    .setVersion("1.0")
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup("api/docs", app, document);

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`
    =================================================
    🚀 Server Running : http://localhost:${port}
    📚 Swagger Docs   : http://localhost:${port}/api/docs
    =================================================
    `);
}
await bootstrap();
