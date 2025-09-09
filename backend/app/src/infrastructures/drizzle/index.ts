import { drizzle } from "drizzle-orm/node-postgres";

type DBConfig = {
  user: string;
  password: string;
  host: string;
  port: number;
  database: string;
};
export const createDBUrl = (DBConfig: DBConfig): string => {
  return `postgres://${DBConfig.user}:${DBConfig.password}@${DBConfig.host}:${DBConfig.port}/${DBConfig.database}`;
};

const dbUser = process.env.DB_USER
  ? process.env.DB_USER
  : "postgres_user_nvew3041nda";
const dbPassword = process.env.DB_PASSWORD
  ? process.env.DB_PASSWORD
  : "postgres_pass_02ifjf41ncvrr";
const dbHost = process.env.DB_HOST ? process.env.DB_HOST : "localhost";
const dbPort = process.env.DB_PORT ? Number(process.env.DB_PORT) : 5432;
const dbDatabase = process.env.DB_DATABASE
  ? process.env.DB_DATABASE
  : "LocalDB";

export const dbConfig: DBConfig = {
  user: dbUser,
  password: dbPassword,
  host: dbHost,
  port: dbPort,
  database: dbDatabase,
};

export const db = drizzle({
  connection: {
    connectionString: createDBUrl(dbConfig),
  },
});
