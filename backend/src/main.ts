import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { VersioningType } from "@nestjs/common";
import { AppModule } from "./app.module.js";
import { ValidationPipe } from "@nestjs/common/pipes/index.js";
import { HttpExceptionFilter } from "./common/filters/http-exception.filter.js";
import cookieParser from "cookie-parser";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: "1",
  });

  app.useGlobalFilters(new HttpExceptionFilter());

  app.use(cookieParser());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    })
  );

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
