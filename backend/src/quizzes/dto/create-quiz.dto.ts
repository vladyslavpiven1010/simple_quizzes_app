import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsNotEmpty,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { Errors } from '../../common/enums/errors.enum';
import { trimString } from '../../common/transforms/trim.transform';
import { CreateQuestionDto } from './create-question.dto';

export class CreateQuizDto {
  @Transform(({ value }) => trimString(value))
  @IsString()
  @IsNotEmpty({ message: Errors.QUIZ_TITLE_REQUIRED })
  @MaxLength(160)
  title!: string;

  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(50)
  @ValidateNested({ each: true })
  @Type(() => CreateQuestionDto)
  questions!: CreateQuestionDto[];
}
