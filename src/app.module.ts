import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ServeursModule } from './serveurs/serveurs.module.js';
import { CanauxModule } from './canaux/canaux.module.js';
import {AcceptLanguageResolver, HeaderResolver, I18nModule, QueryResolver} from "nestjs-i18n";
import { MessagesModule } from './messages/messages.module.js';
import path from "node:path";
import { TypeOrmModule } from '@nestjs/typeorm';
import {ConfigModule} from "@nestjs/config";
import {Serveur} from "./serveurs/entities/entities.js";
import {ServeursService} from "./serveurs/serveurs.service.js";
import {Message} from "./messages/entities/message.entity.js";
import {Canal} from "./canaux/entities/canaux.entity.js";
import { UtilisateursModule } from './utilisateurs/utilisateurs.module.js';
import { Utilisateur } from './utilisateurs/entities/utilisateur.entity.js';
import { AuthModule } from './auth/auth.module.js';

//export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    /*ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'discreddit_3-w1_frantz-philippe_stive-wilfrid_api',
    }),*/
    ServeursModule,
    CanauxModule,
    ConfigModule.forRoot(),
    I18nModule.forRoot({
      fallbackLanguage: 'fr',
      loaderOptions: {
        path: path.join(import.meta.dirname, '/i18n/'),
        watch: true,
      },
      resolvers: [
        { use: QueryResolver, options: ['lang'] },
        AcceptLanguageResolver,
        new HeaderResolver(['x-lang']),
      ],
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DATABASE_HOST,
      port: +process.env.DATABASE_PORT!,
      username: process.env.DATABASE_USER,
      password: process.env.DATABASE_PASSWORD,
      database: process.env.DATABASE_NAME,
      entities: [Serveur, Canal, Message, Utilisateur],
      synchronize: true,
      logging: true,
    }),
    MessagesModule,
    UtilisateursModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService,ServeursService],
  exports: [ServeursService],
})
export class AppModule {}
