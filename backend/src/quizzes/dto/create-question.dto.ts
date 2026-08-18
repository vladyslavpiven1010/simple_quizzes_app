import { Transform } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsString,
  MaxLength,
  ValidateIf,
} from 'class-validator';
import { Errors } from '../../common/enums/errors.enum';
import { trimString, trimStringArray } from '../../common/transforms/trim.transform';
import { QuestionType } from '../../database/models/question.model';

export class CreateQuestionDto {
  @Transform(({ value }) => trimString(value))
  @IsString()
  @IsNotEmpty({ message: Errors.QUESTION_TEXT_REQUIRED })
  @MaxLength(500)
  text!: string;

  @IsEnum(QuestionType)
  type!: QuestionType;

  @ValidateIf((question: CreateQuestionDto) => question.type === QuestionType.CHECKBOX)
  @Transform(({ value }) => trimStringArray(value))
  @IsArray()
  @ArrayMinSize(2, { message: Errors.CHECKBOX_OPTIONS_REQUIRED })
  @ArrayMaxSize(20)
  @IsString({ each: true })
  @IsNotEmpty({ each: true, message: Errors.CHECKBOX_OPTION_REQUIRED })
  @MaxLength(200, { each: true })
  options?: string[];

  @ValidateIf((question: CreateQuestionDto) => question.type === QuestionType.BOOLEAN)
  @IsBoolean()
  booleanAnswer?: boolean;

  @ValidateIf((question: CreateQuestionDto) => question.type === QuestionType.INPUT)
  @Transform(({ value }) => trimString(value))
  @IsString()
  @IsNotEmpty({ message: Errors.INPUT_ANSWER_REQUIRED })
  @MaxLength(500)
  inputAnswer?: string;

  @ValidateIf((question: CreateQuestionDto) => question.type === QuestionType.CHECKBOX)
  @Transform(({ value }) => trimStringArray(value))
  @IsArray()
  @ArrayMinSize(1, { message: Errors.CHECKBOX_ANSWERS_REQUIRED })
  @IsString({ each: true })
  @IsNotEmpty({ each: true, message: Errors.CHECKBOX_ANSWERS_REQUIRED })
  checkboxAnswers?: string[];
}
