import { Injectable } from '@nestjs/common';

@Injectable()
export class TenantService {
  // You can later move this to environment variable (.env)
  private readonly VALID_API_KEY = process.env.External_API_KEY;

  validateApiKey(apiKey: string): boolean {
    return apiKey === this.VALID_API_KEY;
  }
}
