import { Association } from '../associations/associations.entity';
import { User } from '../users/user.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Role {
  @ManyToOne(() => User, (user) => user.roles)
  //@JoinColumn()
  public user: User;

  @ManyToOne(() => Association, (asso) => asso.roles)
  //@JoinColumn()
  public association: Association;

  @PrimaryGeneratedColumn()
  public id: number;

  @Column()
  public name: string;
}
