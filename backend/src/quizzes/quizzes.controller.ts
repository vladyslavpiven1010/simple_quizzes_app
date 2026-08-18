import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';
import { Errors } from '../common/enums/errors.enum';
import { CreateQuizDto } from './dto/create-quiz.dto';
import { QuizDetailsDto, QuizListItemDto } from './dto/quiz-response.dto';
import { QuizzesService } from './quizzes.service';

const parseQuizIdPipe = new ParseUUIDPipe({
  version: '7',
  exceptionFactory: () => new BadRequestException(Errors.INVALID_QUIZ_ID),
});

@Controller('quizzes')
export class QuizzesController {
  constructor(private readonly quizzesService: QuizzesService) {}

  @Post()
  create(@Body() payload: CreateQuizDto): Promise<QuizDetailsDto> {
    return this.quizzesService.create(payload);
  }

  @Get()
  findAll(): Promise<QuizListItemDto[]> {
    return this.quizzesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', parseQuizIdPipe) id: string): Promise<QuizDetailsDto> {
    return this.quizzesService.findOne(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', parseQuizIdPipe) id: string): Promise<void> {
    return this.quizzesService.remove(id);
  }
}
