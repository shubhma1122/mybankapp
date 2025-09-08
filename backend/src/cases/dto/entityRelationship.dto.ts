import { IsArray  , IsObject  } from "class-validator"
import { Type } from "class-transformer";

export class entityrelationshipDTO
{
    @IsArray()
    @IsObject({each:true})
    nodes: object[];

    @IsArray()
    @IsObject({each:true})
    links:object[];
}