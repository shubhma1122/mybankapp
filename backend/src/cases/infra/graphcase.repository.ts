import { ArangoService } from 'src/db/arango.service';
import { GraphCaseRepositoryInterface } from '../domain/interfaces/graphcase.repository.interface';
import { UserData } from 'src/aggregator/dto/relationshipnetwork.dto';
import { aql } from 'arangojs';
import { Injectable } from '@nestjs/common';
import { log } from 'console';
import { GraphResultDTO } from 'src/aggregator/dto/graphresult.dto';

@Injectable()
export class GraphCaseRepository implements GraphCaseRepositoryInterface {
  constructor(private readonly arangoService: ArangoService) {}

  async insertUserData(userData: UserData): Promise<string | null> {
    try {
      const { visitorId, sessionId, leadId, riskCategory, email, mobile, ip } = userData;
      // Define attributes and their matching fields
      const attrValues = [
        { coll: 'email', edge: 'has_email', fields: { email }, weight: 100 - 90 },
        {
          coll: 'device',
          edge: 'has_device',
          fields: { fingerprint: visitorId },
          weight: 100 - 30,
        },
        { coll: 'mobile', edge: 'has_mobile', fields: { mobile }, weight: 100 - 70 },
        { coll: 'ip', edge: 'has_ip', fields: { ip }, weight: 100 - 50 },
      ];
      // Prepare bindVars for all fields
      const bindVars: Record<string, any> = { visitorId, sessionId, leadId, riskCategory };
      attrValues.forEach((attr, idx) => {
        Object.entries(attr.fields).forEach(([k, v]) => {
          bindVars[`${k}${idx}`] = v;
        });
      });
      // Build AQL for all attribute upserts and edge inserts
      let aqlQuery = `
      LET caseNode = (
        INSERT {
          visitor_id: @visitorId,
          session_id: @sessionId,
          lead_id: @leadId,
          risk_score: @riskCategory
        } INTO case
        RETURN NEW._key
      )
      LET graph_case_id = FIRST(caseNode)
    `;
      attrValues.forEach((attr, idx) => {
        // Build upsert object and insert object dynamically
        const upsertFields = Object.keys(attr.fields)
          .map(k => `${k}: @${k}${idx}`)
          .join(', ');
        const insertFields = Object.keys(attr.fields)
          .map(k => `${k}: @${k}${idx}`)
          .join(', ');
        aqlQuery += `
        LET attr${idx} = (
          UPSERT { ${upsertFields} }
          INSERT { ${insertFields}, _key: graph_case_id }
          UPDATE {}
          IN ${attr.coll}
          RETURN NEW._key
        )
        INSERT {
          _from: CONCAT('case/', graph_case_id),
          _to: CONCAT('${attr.coll}/', FIRST(attr${idx})),
          weight: ${attr.weight}
        } INTO ${attr.edge}
      `;
      });
      aqlQuery += `RETURN graph_case_id`;
      const cursor = await this.arangoService.db.query(aqlQuery, bindVars);
      const graph_case_id = await cursor.next();
      return graph_case_id || null;
    } catch (err) {
      console.log(err, 'error in insertUserData');
      return null;
    }
  }

  // async getEfrScore(graph_case_id: string): Promise<number> {
  //   try {
  //     // Attribute edge list: add or remove keys here only!
  //     const attrList = [
  //       { name: 'email', edge: 'has_email' },
  //       { name: 'mobile', edge: 'has_mobile' },
  //       { name: 'ip', edge: 'has_ip' },
  //       { name: 'device', edge: 'has_device' },
  //     ];

  //     // Generate LET blocks for indegree arrays using TS
  //     const indegreeLets = attrList
  //       .map(
  //         attr => `
  // LET ${attr.name}_indegrees = (
  //   FOR attrNode IN OUTBOUND caseId ${attr.edge}
  //     RETURN LENGTH(FOR v IN INBOUND attrNode ${attr.edge} RETURN 1)-1
  // )`,
  //       )
  //       .join('\n');

  //     // Generate RETURN fields
  //     const returnFields = attrList
  //       .map(attr => `${attr.name}: ${attr.name}_indegrees`)
  //       .join(',\n  ');

  //     // Compose the full AQL query (one return object, no repetition)
  //     const aqlQuery = `
  // LET caseId = @caseId

  // LET path = (
  //   FOR v, e IN ANY SHORTEST_PATH
  //     caseId TO 'supernode/qnode'
  //     has_mobile, has_email, has_ip, has_device, is_P1
  //     OPTIONS { weightAttribute: "weight" }
  //     RETURN e.weight
  // )
  // LET filtered = SLICE(path,1,LENGTH(path)-2)
  // LET nPairs = LENGTH(filtered)/2
  // LET quotients = (
  //   FOR i IN 0..(nPairs - 1)
  //     LET value = filtered[2 * i]
  //     RETURN value / (i + 1)
  // )

  // ${indegreeLets}

  // RETURN {
  //   efr: (100-AVERAGE(quotients))/nPairs,
  //   ${returnFields}
  // }
  // `;

  //     const bindVars = { caseId: `case/${graph_case_id}` };
  //     const cursor = await this.arangoService.db.query(aqlQuery, bindVars);
  //     const result = await cursor.next();

  //     let efrScore = result?.efr ?? 0;

  //     // Access all shared attribute arrays using the attribute list (no repetition)
  //     for (const attr of attrList) {
  //       console.log(
  //         `${attr.name} shared array:`,
  //         Number(result?.[attr.name] - 1 >= 10 ? 100 : (result?.[attr.name] - 1) * 10) ?? [],
  //       );
  //     }
  //     console.log('result', result);

  //     return efrScore ?? 0;
  //   } catch (err) {
  //     console.log(err, 'Error in getEfrScore');
  //     return -1;
  //   }
  // }

  async getEfrScore(graph_case_id: string): Promise<GraphResultDTO | null> {
    try {
      // Attribute edge list: add or remove keys here only!
      const attrList = [
        { name: 'email', edge: 'has_email' },
        { name: 'mobile', edge: 'has_mobile' },
        { name: 'ip', edge: 'has_ip' },
        { name: 'device', edge: 'has_device' },
      ];

      // Generate LET blocks for indegree arrays using TS
      // This section is modified to include the conditional score logic
      const indegreeLets = attrList
        .map(
          attr => `
  LET ${attr.name}_indegrees = (
    FOR attrNode IN OUTBOUND caseId ${attr.edge}
      LET score = LENGTH(FOR v IN INBOUND attrNode ${attr.edge} RETURN 1) - 1
      RETURN score >= 10 ? 100 : score * 10
  )`,
        )
        .join('\n');

      // Generate RETURN fields
      const returnFields = attrList
        .map(attr => `${attr.name}: ${attr.name}_indegrees`)
        .join(',\n    ');

      // Compose the full AQL query (one return object, no repetition)
      const aqlQuery = `
  LET caseId = @caseId

  LET path = (
    FOR v, e IN ANY SHORTEST_PATH
      caseId TO 'supernode/qnode'
      has_mobile, has_email, has_ip, has_device, is_P1
      OPTIONS { weightAttribute: "weight" }
      RETURN e.weight
  )
  LET filtered = SLICE(path,1,LENGTH(path)-2)
  LET nPairs = LENGTH(filtered)/2
  LET quotients = (
    FOR i IN 0..(nPairs - 1)
      LET value = filtered[2 * i]
      RETURN value / (i + 1)
  )

  ${indegreeLets}

  RETURN {
    efr: (100-AVERAGE(quotients))/nPairs,
    ${returnFields}
  }
  `;

      const bindVars = { caseId: `case/${graph_case_id}` };
      const cursor = await this.arangoService.db.query(aqlQuery, bindVars);
      const result = await cursor.next();

      let efrScore = Math.ceil(result?.efr) ?? 0;

      let finalresult: GraphResultDTO = {
        email: 0,
        ip: 0,
        device: 0,
        mobile: 0,
        efrScore: 0,
      };

      // The logic here is now handled by the AQL query above.
      // 'result[attr.name]' will now contain the calculated scores (e.g., [100, 50, 90]).
      for (const attr of attrList) {
        // console.log(
        //   `${attr.name} shared scores from DB:`,
        //   result?.[attr.name] ?? 0,
        // );
        finalresult[attr.name] = result?.[attr.name][0];
      }
      finalresult['efrScore'] = efrScore ?? 0;
      console.log('result', finalresult);

      return finalresult;
    } catch (err) {
      console.log(err, 'Error in getEfrScore');
      return null;
    }
  }

  async get_subgraph(graph_case_id: string, k: number): Promise<any> {
    const cursor = await this.arangoService.db.query(aql`
    FOR v, e, p IN 1..${k} ANY ${`case/${graph_case_id}`}
      has_mobile, has_email, has_ip, has_device
      OPTIONS {order: "bfs"}
      RETURN p
  `);
    let d = await cursor.all();

    return d;
  }

  async update_caseid_riskscore(
    graph_case_id: string,
    case_id: number,
    new_risk_category: string,
  ): Promise<void> {
    await this.arangoService.db.query(
      aql`UPDATE ${graph_case_id} WITH { risk_score: ${new_risk_category}, case_id: ${case_id} }IN case`,
    );
    if (new_risk_category === 'P1') {
      await this.arangoService.db.query(
        aql`INSERT { _from: ${`case/${graph_case_id}`}, _to: 'supernode/qnode' } IN is_P1`,
      );
    }
  }
}
