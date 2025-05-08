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
  //add return type to the function
  async handleEvent(@Body() createEventDto: CreateEventDTO) {
    try {
      const result = await this.eventsService.createEvent(createEventDto);
      if (result) {
        return {
          message: 'Event created successfully',
          statusCode: HttpStatus.CREATED,
        };
      } else {
        return {
          message: 'Event creation failed',
          statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
        };
      }
    } catch (error) {
      return {
        statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Error in processing the request',
      };
    }
  }
}
