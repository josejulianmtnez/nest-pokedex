import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);


  // Establece un prefijo por defecto para ponerse detrás
  // del valor del endpoint, de modo que si se tienen muchos
  // no se tenga que modificar desde cada uno de los
  // controladores
  app.setGlobalPrefix('api/v2')

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,

      // Estas dos confifuraciones permite transofar la información
      // de los dtos establecidos para los query params
      transform: true,
      transformOptions: {
        enableImplicitConversion: true
      }
    }),
  )

  await app.listen(process.env.PORT!);
  console.log(`App running on port ${ process.env.PORT }`)
}
await bootstrap();
