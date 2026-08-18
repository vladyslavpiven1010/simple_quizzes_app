import { v7 as uuidv7 } from 'uuid';
import {
  BelongsTo,
  Column,
  CreatedAt,
  DataType,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
  UpdatedAt,
} from 'sequelize-typescript';
import { Quiz } from './quiz.model';

export enum QuestionType {
  BOOLEAN = 'boolean',
  INPUT = 'input',
  CHECKBOX = 'checkbox',
}

@Table({ tableName: 'questions', underscored: true })
export class Question extends Model<Question> {
  @PrimaryKey
  @Column({ type: DataType.UUID, defaultValue: uuidv7 })
  declare id: string;

  @ForeignKey(() => Quiz)
  @Column({ type: DataType.UUID, allowNull: false })
  declare quizId: string;

  @BelongsTo(() => Quiz)
  declare quiz?: Quiz;

  @Column({ type: DataType.STRING(500), allowNull: false })
  declare text: string;

  @Column({ type: DataType.ENUM(...Object.values(QuestionType)), allowNull: false })
  declare type: QuestionType;

  @Column({ type: DataType.JSONB, allowNull: true })
  declare options: string[] | null;

  @Column({ type: DataType.JSONB, allowNull: false })
  declare correctAnswer: boolean | string | string[];

  @Column({ type: DataType.INTEGER, allowNull: false })
  declare position: number;

  @CreatedAt
  declare createdAt: Date;

  @UpdatedAt
  declare updatedAt: Date;
}
