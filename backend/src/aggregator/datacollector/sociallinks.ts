import { ConfigService } from '@nestjs/config';
import { dataCollectorInterface } from '../domain/datacollector.interface';
import { Injectable, Logger } from '@nestjs/common';
import { onboardingUserDTO } from '../dto/onboardinguser.dto';

@Injectable()
export class socialLinks implements dataCollectorInterface {
  constructor(private readonly configService: ConfigService) {}

  dataCollectorName = 'sociallinks';
  async getdata(data: onboardingUserDTO): Promise<any> {
    try {
      const { uniqueId, email, ip } = data;
      // console.log('data', data);

      let responseData = await fetch(
        `https://socialscore.sl-int.team/api/v1/search/?api_key=${this.configService.get<string>('SOCIAL_LINKS_API_KEY')}&report=false`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            phone: `+91${uniqueId}`,
            email: 'makarand.gijam22@gmail.com',
            ip: '202.189.251.191',
          }),
        },
      );

      if (!responseData.ok) {
        throw new Error(
          `API request failed with status ${responseData.status}`,
        );
      }

      let responseData2 = await responseData.json();

      const { id } = responseData2;

      let socialLinksData = await fetch(
        `https://socialscore.sl-int.team/api/v1/search/task/${id}?api_key=${this.configService.get<string>('SOCIAL_LINKS_API_KEY')}`,
      );

      if (!socialLinksData.ok) {
        throw new Error(
          `API request failed with status ${socialLinksData.status}`,
        );
      }

      socialLinksData = await socialLinksData.json();

      return socialLinksData;
    } catch (error) {
      Logger.error('Error fetching Social Links Data', error);
    }
  }
}
