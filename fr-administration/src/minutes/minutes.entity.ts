import { ApiProperty } from "@nestjs/swagger"
import { Association } from "src/associations/associations.entity";
import { User } from "src/users/user.entity";
import { Column, Entity, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

export class MinuteInput {

    @ApiProperty({
        description: 'The content of the minute, should relate the accepted motions',
        example: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum et sagittis sem. Praesent sollicitudin lacus.",
        type: String,
    })
    public content: string;

    @ApiProperty({
        description: 'The ids of the voters. These should be the same than the users that are members of the association',
        example: "1,2,3",
        type: Int32Array,
    })
    public idVoters: number[];

    @ApiProperty({
        description: 'The date when the general assembly occured',
        example: "12/12/2021",
        type: String,
    })
    public date: string;

    @ApiProperty({
        description: 'The id of the association',
        example: "1",
        type: Number,
    })
    public idAssociation: number;

}

export class MinutePutInput {

    @ApiProperty({
        description: 'The content of the minute, should relate the accepted motions',
        example: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum et sagittis sem. Praesent sollicitudin lacus.",
        type: String,
    })
    public content?: string;

    @ApiProperty({
        description: 'The ids of the voters. These should be the same than the users that are members of the association',
        example: "1,2,3",
        type: Int32Array,
    })
    public idVoters?: number[];

    @ApiProperty({
        description: 'The date when the general assembly occured',
        example: "12/12/2021",
        type: String,
    })
    public date?: string;

    @ApiProperty({
        description: 'The id of the association',
        example: "1",
        type: Number,
    })
    public idAssociation?: number;

}

@Entity()
export class Minute {

    @PrimaryGeneratedColumn()
    public id: number

    @Column()
    public content: string

    @Column()
    public date: Date

    @ManyToMany(() => User, {eager: true})
    @JoinTable()
    voters: User[]

    @ManyToOne(() => Association,  (asso) => asso.id, {eager: false})
    association: Association

}