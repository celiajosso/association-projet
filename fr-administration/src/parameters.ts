import { ApiProperty } from "@nestjs/swagger"

export class Parameters {
    @ApiProperty({
        description:"id d'un paramètre",
        example:1,
        type:Number
    })
    public id: number
    default : 1
}