import { dataMapperInterface } from '../domain/datamapper.interface';
import { CognitiveIntelligenceDTO } from '../dto/cognitiveintelligence.dto';

export class cognativeIntell implements dataMapperInterface {
  constructor() {}
  categoryName = 'cognativeIntell';

  mapData(data: any): CognitiveIntelligenceDTO {
    return {
      pinch_zoom_scale_min: 10,
      pinch_zoom_scale_max: 10,
      touch_point_within_screenX: 10,
      touch_point_within_screenY: 10,
      sudden_scale_spike: true,
      high_touch_velocity_X: 10,
      high_touch_velocity_Y: 10,
      correlation_clientX: true,
      correlation_clientY: true,
    };
  }
}
