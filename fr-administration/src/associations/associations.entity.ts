import { ApiProperty } from '@nestjs/swagger'
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import { Role } from '../roles/role.entity'

export class AssociationInput {
  @ApiProperty({
    description: "nom de l'association",
    example: 'SPA',
    type: String,
  })
  public name: string
}

@Entity()
export class Association {
  @PrimaryGeneratedColumn({ name: 'id' })
  id!: number

  @Column()
  public name: string

  @OneToMany(() => Role, userRole => userRole.association, {
    onDelete: 'CASCADE',
    orphanedRowAction: 'delete',
  })
  roles: Role[]
}
