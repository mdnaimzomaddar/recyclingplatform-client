import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

const mongo = globalThis.mongoClient ?? new MongoClient(process.env.MONGODB_URI);
globalThis.mongoClient = mongo;
await mongo.connect();
// fix mongodb connection
export const db = mongo.db();
export const closeDb = () => mongo.close();

export const auth = betterAuth({
  database: mongodbAdapter(db),
  emailAndPassword: { enabled: true },
  socialProviders: process.env.GOOGLE_CLIENT_ID
    ? { google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET } }
    : {},
  user: {
    additionalFields: {
      // input: false means a user can never set or change their own role
      role: { type: "string", defaultValue: "customer", input: false },
      phone: { type: "string", required: false },
      isActive: { type: "boolean", defaultValue: true, input: false },
    },
  },
  databaseHooks: {
    session: {
      create: {
        before: async (session, ctx) => {
          const user = await ctx.context.internalAdapter.findUserById(session.userId);
          if (user?.isActive === false) return false; // deactivated users cannot log in
        },
      },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;
      if (!ctx.body?.name?.trim() || !ctx.body?.phone?.trim()) {
        throw new APIError("BAD_REQUEST", { message: "Name and phone number are required" });
      }
    }),
  },
  plugins: [
    jwt({ jwt: { definePayload: ({ user }) => ({ id: user.id, email: user.email, role: user.role }) } }),
    nextCookies(),
  ],
});
