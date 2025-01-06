import { ApiProperty } from '@nestjs/swagger';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Role } from '../roles/role.entity';

export class UserInput {
  @ApiProperty({
    description: 'The username of the user',
    example: 'jdoe',
    type: String,
  })
  public username: string;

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
    description: 'The date birth of the user',
    example: '01/01/2000',
    type: Date,
  })
  public birth: Date;

  @ApiProperty({
    description:
      'The password of the user (between 12 and 128 characters, at least one uppercase, one lowercase, one number, and one special character)',
    example: 'aBc123&aBc123',
    type: String,
  })
  public password?: string;
}

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  public id: number;

  @Column()
  public username: string;

  @Column()
  public lastname: string;

  @Column()
  public firstname: string;

  @Column({ nullable: true })
  public birth: Date;

  @Column()
  public password?: string;

  @OneToMany(() => Role, (userRole) => userRole.user)
  roles: Role[];
}
