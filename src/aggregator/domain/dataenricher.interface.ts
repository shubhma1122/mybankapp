export interface dataEnricherInterface {
    dataEnricher: string
    getdata(data: any): Promise<any>;
}