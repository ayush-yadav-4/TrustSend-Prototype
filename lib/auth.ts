import NextAuth from "next-auth";
import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { authenticate } from "@/lib/auth-utils";

// Define the auth configuration
const authConfig: NextAuthConfig = {
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          console.error("[Auth] Missing credentials");
          return null;
        }

        const identifier = (credentials.email as string).trim()
        const password = credentials.password as string

        const result = await authenticate(identifier, password)

        if (!result.success || !result.user) {
          console.error("[Auth] Credentials rejected");
          return null
        }

        return {
          id: result.user.id,
          name: result.user.name,
          email: result.user.email,
          isDemo: result.user.isDemo,
          scenarioId: result.user.scenarioId,
        }
      },
    }),
  ],

  pages: {
    signIn: "/auth/signin",
  },

  session: {
    strategy: "jwt" as const,
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.isDemo = user.isDemo ?? false;
        token.scenarioId = user.scenarioId;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.isDemo = token.isDemo as boolean;
        session.user.scenarioId = token.scenarioId as string;
      }
      return session;
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
};

// Export the handlers and auth functions
export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);