import { ConfigService } from '@nestjs/config';
import { SequelizeModuleOptions } from '@nestjs/sequelize';
import { Question } from './models/question.model';
import { Quiz } from './models/quiz.model';

export const createSequelizeOptions = (config: ConfigService): SequelizeModuleOptions => ({
  dialect: 'postgres',
  host: config.getOrThrow<string>('DB_HOST'),
  port: config.getOrThrow<number>('DB_PORT'),
  database: config.getOrThrow<string>('DB_NAME'),
  username: config.getOrThrow<string>('DB_USER'),
  password: config.getOrThrow<string>('DB_PASSWORD'),
  models: [Quiz, Question],
  synchronize: false,
  logging: config.get<boolean>('DB_LOGGING', false) ? console.log : false,
  dialectOptions: config.get<boolean>('DB_SSL', false)
    ? { ssl: { require: true, rejectUnauthorized: false } }
    : undefined,
});
