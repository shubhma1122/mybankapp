export interface DataMapperInterface {
  categoryName: string;
  mapData(data: Map<string, any[] | any>): any;
}
