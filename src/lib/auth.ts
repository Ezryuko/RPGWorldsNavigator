import { betterAuth } from "better-auth";
import { username } from "better-auth/plugins";
import { Pool } from "pg";
import { randomUUID } from "node:crypto";

const connectionString = process.env.DATABASE_URL;

if(!connectionString){
    throw new Error("DATABASE_URL environment variable is not defined");
}

const pool = new Pool({
    connectionString
});

export const auth = betterAuth({
    database: pool,

    trustedOrigins: [
        process.env.BETTER_AUTH_TRUSTED_ORIGIN!,
        "https://rpgworldsnavigator-h9nd1weg-spirit-arrow-games.vercel.app",
    ],

    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!
        }
    },

    account: {
        accountLinking: {
            enabled: true,
            trustedProviders: ["google"]
        }
    },

    emailAndPassword: {
        enabled: true
    },

    plugins: [username()],

    advanced: {
        database: {
            generateId: () => randomUUID()
        }
    }
});