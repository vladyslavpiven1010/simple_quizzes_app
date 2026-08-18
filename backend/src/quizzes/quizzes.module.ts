import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Question } from '../database/models/question.model';
import { Quiz } from '../database/models/quiz.model';
import { QuizzesController } from './quizzes.controller';
import { QuizzesService } from './quizzes.service';

@Module({
  imports: [SequelizeModule.forFeature([Quiz, Question])],
  controllers: [QuizzesController],
  providers: [QuizzesService],
})
export class QuizzesModule {}
