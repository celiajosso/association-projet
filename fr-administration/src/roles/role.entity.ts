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
  @ManyToOne(() => User, { eager: true })
  @JoinColumn()
  public user: User;

  @ManyToOne(() => Association, { eager: true })
  @JoinColumn()
  public association: Association;

  @PrimaryGeneratedColumn()
  public id: number;

  @Column()
  public name: string;
}
