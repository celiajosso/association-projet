import { ApiProperty } from '@nestjs/swagger';

export class Parameters2 {
  @ApiProperty({
    description: "premier id d'un paramètre",
    example: 1,
    default: 1,
    type: Number,
  })
  public id1: number;

  @ApiProperty({
    description: "deuxième id d'un paramètre",
    example: 1,
    default: 1,
    type: Number,
  })
  public id2: number;
}
