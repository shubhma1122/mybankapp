export interface IEventRepository {
  getEventDataByUniqueId(data: any): Promise<any>;
}
