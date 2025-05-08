import {
  Controller,
  Post,
  Body,
  HttpStatus,
  Get,
  UsePipes,
  ValidationPipe,
  UseGuards,
} from '@nestjs/common';

import { EventService } from '../service/event.service';
import { CreateEventDTO } from '../dto/create-event.dto';
import { ApiKeyGuard } from 'src/auth/guards/api-key.guard';

@UseGuards(ApiKeyGuard)
@Controller('api/v1')
export class EventController {
  constructor(private readonly eventsService: EventService) {}

  @Get('/')
  async handleGetEvent() {
    return 'Server Running';
  }

  @Post('/event')
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async handleEvent(@Body() createEventDto: CreateEventDTO) {
    try {
      const result = await this.eventsService.createEvent(createEventDto);
      return result;
    } catch (error) {
      return {
        statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Error in processing the request',
      };
    }
  }
}
