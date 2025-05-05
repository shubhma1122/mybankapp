import {
  Controller,
  Post,
  Body,
  Res,
  HttpStatus,
  Get,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';

import { Response } from 'express';
import { EventService } from '../service/event.service';
import { CreateEventDTO } from '../dto/create-event.dto';

@Controller('api/v1')
export class EventController {
  constructor(private readonly eventsService: EventService) {}

  @Get('/')
  async handleGetEvent(@Res() res: Response) {
    return res.send('Server Running');
  }

  @Post('/event')
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async handleEvent(
    @Body() createEventDto: CreateEventDTO,
    @Res() res: Response,
  ) {
    try {
      const result = await this.eventsService.createEvent(createEventDto);
      return res.status(result.statusCode).json(result);
    } catch (error) {
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Error in processing the request',
      });
    }
  }
}
