import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { Errors } from '../../common/enums/errors.enum';
import { CreateQuizDto } from './create-quiz.dto';

describe('CreateQuizDto', () => {
  it('rejects a whitespace-only title after transformation', async () => {
    const payload = plainToInstance(CreateQuizDto, {
      title: '   ',
      questions: [{ text: 'Valid question', type: 'boolean', booleanAnswer: true }],
    });

    const errors = await validate(payload);

    expect(errors[0]?.constraints?.isNotEmpty).toBe(Errors.QUIZ_TITLE_REQUIRED);
  });

  it('trims the title and question text', () => {
    const payload = plainToInstance(CreateQuizDto, {
      title: '  Quiz title  ',
      questions: [{ text: '  Question text  ', type: 'boolean', booleanAnswer: true }],
    });

    expect(payload.title).toBe('Quiz title');
    expect(payload.questions[0]?.text).toBe('Question text');
  });
});
