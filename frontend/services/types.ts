export type QuestionType = 'boolean' | 'input' | 'checkbox';

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  options: string[] | null;
  correctAnswer: boolean | string | string[];
  position: number;
}

export interface Quiz {
  id: string;
  title: string;
  questions: Question[];
  createdAt: string;
  updatedAt: string;
}

export interface QuizListItem {
  id: string;
  title: string;
  questionCount: number;
  createdAt: string;
}

export interface CreateQuizPayload {
  title: string;
  questions: Array<{
    text: string;
    type: QuestionType;
    options?: string[];
    booleanAnswer?: boolean;
    inputAnswer?: string;
    checkboxAnswers?: string[];
  }>;
}
