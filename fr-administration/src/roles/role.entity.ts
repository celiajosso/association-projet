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
  public idUser: number;

  @ManyToOne(() => Association, { eager: true })
  @JoinColumn()
  public idAssociation: number;

  @PrimaryGeneratedColumn()
  public idRole: number;

  @Column()
  public name: string;
}
