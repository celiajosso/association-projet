import { ApiProperty } from '@nestjs/swagger';
import {
  Column,
  Entity,
  JoinTable,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Role } from '../roles/role.entity';

export class UserInput {
  @ApiProperty({
    description: 'The lastname of the user',
    example: 'Doe',
    type: String,
  })
  public lastname: string;

  @ApiProperty({
    description: 'The firstname of the user',
    example: 'John',
    type: String,
  })
  public firstname: string;

  @ApiProperty({
    description: 'The age of the user',
    example: 18,
    minimum: 18,
    default: 18,
    type: Number,
  })
  public age?: number;

  @ApiProperty({
    description: 'The password of the user',
    example: 'abc123',
    type: String,
  })
  public password?: string;
}

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  public id: number;

  @Column()
  public lastname: string;

  @Column()
  public firstname: string;

  @Column({ nullable: true })
  public age?: number;

  @Column()
  public password?: string;

  @OneToMany(() => Role, (userRole) => userRole.user)
  roles: Role[];
}
