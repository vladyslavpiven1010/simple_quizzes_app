import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { fn, col } from 'sequelize';
import { Sequelize } from 'sequelize-typescript';
import { Errors } from '../common/enums/errors.enum';
import { Question, QuestionType } from '../database/models/question.model';
import { Quiz } from '../database/models/quiz.model';
import { CreateQuestionDto } from './dto/create-question.dto';
import { CreateQuizDto } from './dto/create-quiz.dto';
import { QuizDetailsDto, QuizListItemDto } from './dto/quiz-response.dto';

@Injectable()
export class QuizzesService {
  constructor(
    @InjectModel(Quiz) private readonly quizModel: typeof Quiz,
    @InjectModel(Question) private readonly questionModel: typeof Question,
    private readonly sequelize: Sequelize,
  ) {}

  async create(payload: CreateQuizDto): Promise<QuizDetailsDto> {
    const normalizedQuestions = payload.questions.map((question, position) =>
      this.normalizeQuestion(question, position),
    );

    const quizId = await this.sequelize.transaction(async (transaction) => {
      const quiz = await this.quizModel.create({ title: payload.title } as Quiz, { transaction });
      await this.questionModel.bulkCreate(
        normalizedQuestions.map((question) => ({ ...question, quizId: quiz.id }) as Question),
        { transaction },
      );
      return quiz.id;
    });

    return this.findOne(quizId);
  }

  async findAll(): Promise<QuizListItemDto[]> {
    const quizzes = await this.quizModel.findAll({
      attributes: ['id', 'title', 'createdAt', [fn('COUNT', col('questions.id')), 'questionCount']],
      include: [{ model: this.questionModel, attributes: [], required: false }],
      group: ['Quiz.id'],
      order: [['createdAt', 'DESC']],
      subQuery: false,
    });

    return quizzes.map((quiz) => ({
      id: quiz.id,
      title: quiz.title,
      questionCount: Number(quiz.getDataValue('questionCount' as keyof Quiz) ?? 0),
      createdAt: quiz.createdAt,
    }));
  }

  async findOne(id: string): Promise<QuizDetailsDto> {
    const quiz = await this.quizModel.findByPk(id, {
      include: [{ model: this.questionModel, separate: true, order: [['position', 'ASC']] }],
    });

    if (!quiz) {
      throw new NotFoundException(Errors.QUIZ_NOT_FOUND);
    }

    return {
      id: quiz.id,
      title: quiz.title,
      createdAt: quiz.createdAt,
      updatedAt: quiz.updatedAt,
      questions: (quiz.questions ?? []).map((question) => ({
        id: question.id,
        text: question.text,
        type: question.type,
        options: question.options,
        correctAnswer: question.correctAnswer,
        position: question.position,
      })),
    };
  }

  async remove(id: string): Promise<void> {
    const deletedCount = await this.quizModel.destroy({ where: { id } });
    if (deletedCount === 0) {
      throw new NotFoundException(Errors.QUIZ_NOT_FOUND);
    }
  }

  private normalizeQuestion(question: CreateQuestionDto, position: number): Partial<Question> {
    if (question.type === QuestionType.BOOLEAN) {
      return {
        text: question.text,
        type: question.type,
        options: null,
        correctAnswer: question.booleanAnswer,
        position,
      };
    }

    if (question.type === QuestionType.INPUT) {
      return {
        text: question.text,
        type: question.type,
        options: null,
        correctAnswer: question.inputAnswer,
        position,
      };
    }

    const options = question.options ?? [];
    const answers = question.checkboxAnswers ?? [];
    if (new Set(options.map((option) => option.toLocaleLowerCase())).size !== options.length) {
      throw new BadRequestException(Errors.CHECKBOX_OPTIONS_DUPLICATED);
    }
    if (new Set(answers).size !== answers.length) {
      throw new BadRequestException(Errors.CHECKBOX_ANSWERS_DUPLICATED);
    }
    if (answers.some((answer) => !options.includes(answer))) {
      throw new BadRequestException(Errors.CHECKBOX_ANSWER_INVALID);
    }

    return {
      text: question.text,
      type: question.type,
      options,
      correctAnswer: answers,
      position,
    };
  }
}
