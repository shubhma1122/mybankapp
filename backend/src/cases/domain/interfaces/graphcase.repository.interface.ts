import { GraphResultDTO } from 'src/aggregator/dto/graphresult.dto';
import { UserData } from 'src/aggregator/dto/relationshipnetwork.dto';

export interface GraphCaseRepositoryInterface {
  insertUserData(userdata: UserData): Promise<string | null>;
  getEfrScore(graph_case_id: string): Promise<GraphResultDTO | null>;
  update_caseid_riskscore(
    graph_case_id: string,
    case_id: number,
    new_risk_score: string,
  ): Promise<void>;
  get_subgraph(graph_case_id: string, k: number): Promise<any>;
}
