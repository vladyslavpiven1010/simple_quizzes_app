import { QuestionType } from '../../database/models/question.model';

export interface QuizListItemDto {
  id: string;
  title: string;
  questionCount: number;
  createdAt: Date;
}

export interface QuestionResponseDto {
  id: string;
  text: string;
  type: QuestionType;
  options: string[] | null;
  correctAnswer: boolean | string | string[];
  position: number;
}

export interface QuizDetailsDto {
  id: string;
  title: string;
  questions: QuestionResponseDto[];
  createdAt: Date;
  updatedAt: Date;
}
