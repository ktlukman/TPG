import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:3000",
  fetchOptions: {
    onRequest: (ctx) => {
      // Set Origin header for server-side requests (e.g., during seeding),
      // since better-auth requires it for CSRF protection.
      if (typeof window === "undefined") {
        const origin = process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:3000";
        ctx.headers.set("origin", origin);
      }
    },
  },
});
