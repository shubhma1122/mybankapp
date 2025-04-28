import { Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DrizzleService } from '../db/drizzle.service';
import * as schema from '../db/schema';
import { CreateEventDto } from './dto/create-event.dto';
import { and, eq } from 'drizzle-orm';
import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';

@Injectable()
export class EventsService {
  private readonly db: NodePgDatabase<typeof schema>;

  constructor(private readonly drizzleService: DrizzleService) {}

  async createEvent(createEventDto: CreateEventDto) {
    // Validate required fields
    if (
      !createEventDto.uniqueId ||
      !createEventDto.visitorId ||
      !createEventDto.sessionId
    ) {
      throw new BadRequestException(
        'Missing required fields: uniqueId, visitorId, or sessionId',
      );
    }

    try {
      await this.drizzleService.db!.transaction(async (tx) => {
        // Web Main Block
        const webMainDetails: CreateEventDto = {
          uniqueId: createEventDto.uniqueId,
          visitorId: createEventDto.visitorId,
          sessionId: createEventDto.sessionId,
          name: createEventDto.webMain?.eventName,
        };

        if (createEventDto.webMain) {
          await tx.insert(schema.event).values(webMainDetails);
        }

        // Audio Devices
        // if (createEventDto.audioDevices?.length) {
        //   await tx.insert(schema.audioDevicesTable).values(
        //     createEventDto.audioDevices.map((device) => ({
        //       uniqueId: createEventDto.uniqueId,
        //       visitorId: createEventDto.visitorId,
        //       sessionId: createEventDto.sessionId,
        //       groupId: device.groupId,
        //       audioDeviceId: device.audioDeviceId,
        //       audioLabel: device.AudioLabel,
        //     })),
        //   );
        // }

        // HTML Elements
        // if (createEventDto.htmlElements?.length) {
        //   await tx.insert(schema.htmlElementsTable).values(
        //     createEventDto.htmlElements.map((element) => ({
        //       uniqueId: createEventDto.uniqueId,
        //       visitorId: createEventDto.visitorId,
        //       sessionId: createEventDto.sessionId,
        //       tagName: element.tagName,
        //       src: element.src,
        //       className: element.className,
        //       htmlId: element.htmlId,
        //     })),
        //   );
        // }

        // Media Devices
        // if (createEventDto.mediaDevices?.length) {
        //   await tx.insert(schema.mediaDevicesTable).values(
        //     createEventDto.mediaDevices.map((device) => ({
        //       uniqueId: createEventDto.uniqueId,
        //       visitorId: createEventDto.visitorId,
        //       sessionId: createEventDto.sessionId,
        //       kind: device.kind,
        //       deviceId: device.deviceId,
        //       label: device.label,
        //     })),
        //   );
        // }

        // Fonts
        if (createEventDto.fonts?.length) {
          await tx.insert(schema.event).values(
            createEventDto.fonts.map((font) => ({
              uniqueId: createEventDto.uniqueId,
              visitorId: createEventDto.visitorId,
              sessionId: createEventDto.sessionId,
              fontName: font.fontName,
              unicodeRange: font.unicodeRange,
              weight: font.weight,
              stretch: font.stretch,
              style: font.style,
            })),
          );
        }

        // Pinch Zoom Events
        // if (createEventDto.pinchZoomEvents?.length) {
        //   await tx.insert(schema.pinchZoomTable).values(
        //     createEventDto.pinchZoomEvents.map((event) => ({
        //       uniqueId: createEventDto.uniqueId,
        //       visitorId: createEventDto.visitorId,
        //       sessionId: createEventDto.sessionId,
        //       zoomType: event.zoomType,
        //       pinchStartX1: event.pinchStartX1,
        //       pinchStartX2: event.pinchStartX2,
        //       pinchStartY1: event.pinchStartY1,
        //       pinchStartY2: event.pinchStartY2,
        //       pinchEndX1: event.pinchEndX1,
        //       pinchEndX2: event.pinchEndX2,
        //       pinchEndY1: event.pinchEndY1,
        //       pinchEndY2: event.pinchEndY2,
        //       pinchDistance: event.pinchDistance,
        //       scale: event.scale,
        //       clientX: event.clientX,
        //       clientY: event.clientY,
        //     })),
        //   );
        // }

        // Android Main Block
        // if (createEventDto.androidMain) {
        //   await tx.insert(schema.androidMainTable).values({
        //     uniqueId: createEventDto.uniqueId,
        //     visitorId: createEventDto.visitorId,
        //     sessionId: createEventDto.sessionId,
        //     ...createEventDto.androidMain,
        //   });
        // }

        // Wi-Fi Interfaces
        if (createEventDto.wifiInterfaces?.length) {
          await tx.insert(schema.event).values(
            createEventDto.wifiInterfaces.map((interfaceData) => ({
              uniqueId: createEventDto.uniqueId,
              visitorId: createEventDto.visitorId,
              sessionId: createEventDto.sessionId,
              wifiInterface: interfaceData.wifiInterface,
              wifiHardwareAddress: interfaceData.WifiHardwareAddress,
            })),
          );
        }
      });

      return {
        statusCode: 200,
        message: 'Data has been uploaded successfully',
      };
    } catch (error) {
      console.error('Error processing event:', error);
      throw new InternalServerErrorException('Error in processing the request');
    }
  }

  // async getEventsBySession(sessionId: string) {
  //   try {
  //     const webEvents = await this.db
  //       .select()
  //       .from(schema.event)
  //       .where(eq(schema.event.sessionId, sessionId));

  //     const androidEvents = await this.db
  //       .select()
  //       .from(schema.androidMainTable)
  //       .where(eq(schema.androidMainTable.sessionId, sessionId));

  //     return {
  //       webEvents,
  //       androidEvents,
  //     };
  //   } catch (error) {
  //     console.error('Error fetching events:', error);
  //     throw new InternalServerErrorException('Error fetching events');
  //   }
  // }

  async getEventById(uniqueId: string, sessionId: string) {
    try {
      const webEvent = await this.db
        .select()
        .from(schema.event)
        .where(
          and(
            eq(schema.event.uniqueId, uniqueId),
            eq(schema.event.sessionId, sessionId),
          ),
        )
        .limit(1);

      const androidEvent = await this.db
        .select()
        .from(schema.androidMainTable)
        .where(
          and(
            eq(schema.androidMainTable.uniqueId, uniqueId),
            eq(schema.androidMainTable.sessionId, sessionId),
          ),
        )
        .limit(1);

      return {
        webEvent: webEvent[0] || null,
        androidEvent: androidEvent[0] || null,
      };
    } catch (error) {
      console.error('Error fetching event:', error);
      throw new InternalServerErrorException('Error fetching event');
    }
  }
}
