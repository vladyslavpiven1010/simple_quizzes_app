import { plainToInstance, Transform, Type } from 'class-transformer';
import { IsBoolean, IsIn, IsInt, IsString, Max, Min, validateSync } from 'class-validator';

class EnvironmentVariables {
  @IsIn(['development', 'test', 'production'])
  NODE_ENV = 'development';

  @IsInt()
  @Min(1)
  @Max(65535)
  @Type(() => Number)
  PORT = 4000;

  @IsString()
  FRONTEND_URL = 'http://localhost:3000';

  @IsString()
  DB_HOST = 'localhost';

  @IsInt()
  @Min(1)
  @Max(65535)
  @Type(() => Number)
  DB_PORT = 5432;

  @IsString()
  DB_NAME = 'quiz_builder';

  @IsString()
  DB_USER = 'postgres';

  @IsString()
  DB_PASSWORD = 'postgres';

  @IsBoolean()
  @Transform(({ value }) => value === true || value === 'true')
  DB_SSL = false;

  @IsBoolean()
  @Transform(({ value }) => value === true || value === 'true')
  DB_LOGGING = false;
}

export function validateEnvironment(config: Record<string, unknown>): EnvironmentVariables {
  const validated = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });
  const errors = validateSync(validated, { skipMissingProperties: false });

  if (errors.length > 0) {
    throw new Error(errors.toString());
  }

  return validated;
}
