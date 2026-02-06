import { betterAuth } from "better-auth";

export const auth = betterAuth({
  database: {
    // You'll need to configure your database here
    // For now, this is a placeholder
    provider: "sqlite", // or "postgres", "mysql", etc.
    url: process.env.DATABASE_URL || "file:./db.sqlite",
  },
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    // Add social providers as needed
    // github: {
    //   clientId: process.env.GITHUB_CLIENT_ID!,
    //   clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    // },
  },
});
