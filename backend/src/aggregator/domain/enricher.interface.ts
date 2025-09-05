import { AggregateDto } from '../dto/aggregate.dto';


export interface EnricherInterface {
  enrich(aggregateData: AggregateDto): Promise<void>;
}
