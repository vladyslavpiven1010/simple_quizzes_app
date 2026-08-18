import { BadRequestException, NotFoundException } from '@nestjs/common';
import { QuestionType } from '../database/models/question.model';
import { QuizzesService } from './quizzes.service';

describe('QuizzesService', () => {
  const quizModel = {
    create: jest.fn(),
    findByPk: jest.fn(),
    findAll: jest.fn(),
    destroy: jest.fn(),
  };
  const questionModel = { bulkCreate: jest.fn() };
  const sequelize = {
    transaction: jest.fn((callback: (transaction: object) => unknown) => callback({})),
  };
  const service = new QuizzesService(
    quizModel as never,
    questionModel as never,
    sequelize as never,
  );

  beforeEach(() => jest.clearAllMocks());

  it('rejects duplicate checkbox options', async () => {
    await expect(
      service.create({
        title: 'Test',
        questions: [
          {
            text: 'Choose',
            type: QuestionType.CHECKBOX,
            options: ['A', 'A'],
            checkboxAnswers: ['A'],
          },
        ],
      }),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('throws when deleting an unknown quiz', async () => {
    quizModel.destroy.mockResolvedValue(0);
    await expect(service.remove('missing')).rejects.toBeInstanceOf(NotFoundException);
  });

  it('deletes an existing quiz', async () => {
    quizModel.destroy.mockResolvedValue(1);
    await expect(service.remove('known')).resolves.toBeUndefined();
  });
});
