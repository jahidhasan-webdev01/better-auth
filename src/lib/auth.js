import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

console.log("🔥 AUTH FILE LOADED");
console.log("DB URI:", process.env.DB_URI);

const client = new MongoClient(process.env.DB_URI);
const db = client.db("user-db");

export const auth = betterAuth({
    emailAndPassword: {
        enabled: true,
        // requireEmailVerification: true,
    },
    database: mongodbAdapter(db, {
        client
    }),
});