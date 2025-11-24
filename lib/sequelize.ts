// lib/sequelize.ts
import { Sequelize } from "sequelize";
import pg from "pg";

const dbUrl = process.env.BANORTE_DB_URL;

if (!dbUrl) {
  throw new Error("BANORTE_DB_URL env var is not set");
}

let sequelize: Sequelize;

declare global {
  // eslint-disable-next-line no-var
  var __sequelize: Sequelize | undefined;
}

const commonConfig = {
  dialect: "postgres" as const,
  dialectModule: pg,
  logging: false,
};

if (process.env.NODE_ENV === "production") {
  sequelize = new Sequelize(dbUrl, commonConfig);
} else {
  if (!global.__sequelize) {
    global.__sequelize = new Sequelize(dbUrl, commonConfig);
  }
  sequelize = global.__sequelize;
}

export default sequelize;
