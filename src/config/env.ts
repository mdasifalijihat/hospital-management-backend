import "dotenv/config";

const getEnv = (key: string, defaultValue?: string): string => {
  const value = process.env[key] ?? defaultValue;
  if (value === undefined || value === "") {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
};

export const env = {
  NODE_ENV: getEnv("NODE_ENV", "development") as "development" | "production" | "test",
  PORT: Number(getEnv("PORT", "5000")),
  API_PREFIX: getEnv("API_PREFIX", "/api/v1"),
  CORS_ORIGIN: getEnv("CORS_ORIGIN", "http://localhost:3000")
    .split(",")
    .map((origin) => origin.trim()),

  DATABASE_URL: getEnv("DATABASE_URL"),

  JWT_SECRET: getEnv("JWT_SECRET"),
  JWT_EXPIRES_IN: getEnv("JWT_EXPIRES_IN", "1d"),
  JWT_REFRESH_SECRET: getEnv("JWT_REFRESH_SECRET"),
  JWT_REFRESH_EXPIRES_IN: getEnv("JWT_REFRESH_EXPIRES_IN", "7d"),
  BCRYPT_SALT_ROUNDS: Number(getEnv("BCRYPT_SALT_ROUNDS", "12")),

  RATE_LIMIT_WINDOW_MS: Number(getEnv("RATE_LIMIT_WINDOW_MS", "900000")),
  RATE_LIMIT_MAX: Number(getEnv("RATE_LIMIT_MAX", "100")),
} as const;
