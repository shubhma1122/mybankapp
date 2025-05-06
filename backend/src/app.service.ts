import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return `Server is running on PORT ${process.env.PORT ?? 3000}`;
  }
}
