export interface IEventRepository {
    getEventData(data: any): Promise<any>
}