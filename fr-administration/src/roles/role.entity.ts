import { Association } from '../associations/associations.entity'
import { User } from '../users/user.entity'
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'

@Entity()
export class Role {
  @ManyToOne(() => User, user => user.roles, {
    eager: true,
    onDelete: 'CASCADE',
    orphanedRowAction: 'delete',
  })
  public user: User

  @ManyToOne(() => Association, asso => asso.roles, {
    onDelete: 'CASCADE',
    orphanedRowAction: 'delete',
  })
  public association: Association

  @PrimaryGeneratedColumn()
  public id: number

  @Column()
  public name: string
}
