import { Controller, Get } from '@nestjs/common';
import { InjectPinoLogger, Logger } from 'nestjs-pino';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @InjectPinoLogger(AppController.name) private readonly logger: Logger,
  ) {}

  @Get()
  getHello(): void {
    try {
      throw new Error('Test error');
    } catch (error) {
      this.logger.error(error, 'Error in getHello:');
    }
  }
}
