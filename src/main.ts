import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';

import { ExpressAdapter } from '@nestjs/platform-express';
import express, {Request,Response} from 'express';

const server = express();
let cached: express.Express;

// async function bootstrap() {
//   const app = await NestFactory.create(AppModule, {
//     instrument: ObserveInstrument,
//   });
//   await app.listen(process.env.PORT ?? 3000);
// }
// await bootstrap();


async function bootstrap() {
  if (!cached) {
    const app = await NestFactory.create(AppModule, new ExpressAdapter(server));
    app.enableCors();
    await app.init();
    cached = server;
  }
  return cached;
}
 
export default async (req:Request, res:Response) => {
  const app = await bootstrap();
  app(req, res);
};