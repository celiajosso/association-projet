import { ApiProperty } from '@nestjs/swagger';

export class Parameters {
  @ApiProperty({
    description: "id d'un paramètre",
    example: 1,
    default: 1,
    type: Number,
  })
  public id: number;
}

export class Parameters2 {
  @ApiProperty({
    description: "premier id d'un paramètre",
    example: 1,
    default: 1,
    type: Number,
  })
  public idUser: number;

  @ApiProperty({
    description: "deuxième id d'un paramètre",
    example: 1,
    default: 1,
    type: Number,
  })
  public idAsso: number;
}
