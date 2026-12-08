import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello() {
    return {
      success: true,
      message: 'NestJS is working on Vercel!',
    };
  }

  @Get('health')
  health() {
    return {
      status: 'OK',
      message: 'Serverless deployment successful!',
    };
  }
}
