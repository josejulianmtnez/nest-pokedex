import { join } from 'path'; // Los paquetes de node van al inicio

import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { PokemonModule } from './pokemon/pokemon.module.js';
import { MongooseModule } from '@nestjs/mongoose';
import { CommonModule } from './common/common.module.js';
import { SeedModule } from './seed/seed.module.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { EnvConfiguration } from './config/env.config.js';
import { JoiValidationSchema } from './config/joi.validation.js';

@Module({
  imports: [
    // Leer variables de entorno del .env, instalar el paquete @nestjs/config
    ConfigModule.forRoot({ 
      load: [ EnvConfiguration ],
      validationSchema: JoiValidationSchema,
     }),

    ServeStaticModule.forRoot({
      rootPath: join(import.meta.dirname,'..','public')
    }),

    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: ( configService: ConfigService ) => ({
        uri: configService.get<string>('MONGODB')
      })
    }),

    PokemonModule,

    CommonModule,

    SeedModule,

  ],
})
export class AppModule {} 
