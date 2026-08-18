import { v7 as uuidv7 } from 'uuid';
import {
  Column,
  CreatedAt,
  DataType,
  HasMany,
  Model,
  PrimaryKey,
  Table,
  UpdatedAt,
} from 'sequelize-typescript';
import { Question } from './question.model';

@Table({ tableName: 'quizzes', underscored: true })
export class Quiz extends Model<Quiz> {
  @PrimaryKey
  @Column({ type: DataType.UUID, defaultValue: uuidv7 })
  declare id: string;

  @Column({ type: DataType.STRING(160), allowNull: false })
  declare title: string;

  @HasMany(() => Question)
  declare questions?: Question[];

  @CreatedAt
  declare createdAt: Date;

  @UpdatedAt
  declare updatedAt: Date;
}
