/// <reference types="node" />
import "dotenv/config";
import { defineConfig } from "prisma/config";

const {
    DATABASE_USER,
    DATABASE_PASSWORD,
    DATABASE_HOST,
    DATABASE_NAME,
    DATABASE_PORT,
} = process.env;

export default defineConfig({
    schema: "prisma/schema.prisma",
    migrations: {
        path: "prisma/migrations",
    },
    datasource: {
        url: `mysql://${DATABASE_USER}:${DATABASE_PASSWORD}@${DATABASE_HOST}:${DATABASE_PORT ?? 3306}/${DATABASE_NAME}`,
    },
});
