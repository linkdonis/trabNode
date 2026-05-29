import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn
} from "typeorm"

@Entity("users")
export class User {

  @PrimaryGeneratedColumn()
  id!: number

  @Column()
  nome!: string

  @Column({ unique: true })
  email!: string

  @Column()
  senha!: string

  @Column()
  idade!: number

  @CreateDateColumn()
  createdAt!: Date

  @UpdateDateColumn()
  updatedAt!: Date
}