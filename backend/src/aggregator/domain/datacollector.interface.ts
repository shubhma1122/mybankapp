import { AggregateDto } from '../dto/aggregate.dto';

export interface DataCollectorInterface {
  getdata(aggregateData: AggregateDto): Promise<void>;
}
