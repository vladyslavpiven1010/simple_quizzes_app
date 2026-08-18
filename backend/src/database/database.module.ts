import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { createSequelizeOptions } from './sequelize.options';

@Module({
  imports: [
    SequelizeModule.forRootAsync({
      inject: [ConfigService],
      useFactory: createSequelizeOptions,
    }),
  ],
})
export class DatabaseModule {}
