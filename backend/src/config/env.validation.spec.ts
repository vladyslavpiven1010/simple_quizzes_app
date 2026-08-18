import { validateEnvironment } from './env.validation';

describe('validateEnvironment', () => {
  it('parses false boolean strings as false', () => {
    const config = validateEnvironment({ DB_SSL: 'false', DB_LOGGING: 'false' });

    expect(config.DB_SSL).toBe(false);
    expect(config.DB_LOGGING).toBe(false);
  });

  it('parses ports and true boolean strings', () => {
    const config = validateEnvironment({ PORT: '4100', DB_PORT: '5433', DB_SSL: 'true' });

    expect(config.PORT).toBe(4100);
    expect(config.DB_PORT).toBe(5433);
    expect(config.DB_SSL).toBe(true);
  });
});
