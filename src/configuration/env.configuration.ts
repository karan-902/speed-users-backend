import dotenv from "dotenv";
import { access } from "node:fs";
dotenv.config({ path: [".env"] });
export const dbConfig = {
    host: process.env.DATABASE_HOST!,
    user: process.env.DATABASE_USER!,
    password: process.env.DATABASE_PASSWORD!,
    database: process.env.DATABASE_NAME!,
    connectionLimit: 5,
};
export const stripeKey = process.env.STRIPE_SECRET_KEY!;
export const webHookStripeKey = process.env.STRIPE_WEBHOOK_SECRET_KEY!;
export const jwtConfig = {
    accessTokenSecret: process.env.ACCESS_TOKEN_SECRET!,
    refreshTokenSecret: process.env.REFRESH_TOKEN_SECRET!,
};
