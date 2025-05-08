export interface dataMapperInterface {
  categoryName: string;
  mapData(data: Map<string, any[] | any>): any;
}
