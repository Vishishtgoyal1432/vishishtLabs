
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: {
    strategy: "jwt",
  },

  providers: [
    Credentials({
      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },

      // async authorize(credentials) {
      //   const email = credentials?.email;
      //   const password = credentials?.password;

      //   // 1. Validate the submitted fields
      //   if (
      //     typeof email !== "string" ||
      //     typeof password !== "string"
      //   ) {
      //     return null;
      //   }

      //   // 2. Check the admin email
      //   const adminEmail = process.env.ADMIN_EMAIL;
      //   const passwordHash = process.env.ADMIN_PASSWORD_HASH;

      //   if (!adminEmail || !passwordHash) {
      //     throw new Error("Admin credentials are not configured.");
      //   }

      //   if (email.trim().toLowerCase() !== adminEmail.trim().toLowerCase()) {
      //     return null;
      //   }

      //   // 3. Verify the entered password against the stored hash
      //   const passwordMatches = await bcrypt.compare(
      //     password,
      //     passwordHash
      //   );

      //   if (!passwordMatches) {
      //     return null;
      //   }

      //   // 4. Return the authenticated admin
      //   return {
      //     id: "vishishtlabs-admin",
      //     name: "Vishiht goyal",
      //     email: adminEmail,
      //     role: "admin",
      //   };
      // },

      async authorize(credentials) {
  const email = credentials?.email;
  const password = credentials?.password;

  if (
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    console.error("[AdminAuth] Invalid credential field types");
    return null;
  }

  const adminEmail = process.env.ADMIN_EMAIL;
  const passwordHash = process.env.ADMIN_PASSWORD_HASH;

  if (!adminEmail || !passwordHash) {
    console.error("[AdminAuth] Required environment variable missing", {
      hasAdminEmail: Boolean(adminEmail),
      hasPasswordHash: Boolean(passwordHash),
    });

    throw new Error("Admin credentials are not configured.");
  }

  if (email.trim().toLowerCase() !== adminEmail.trim().toLowerCase()) {
    console.error("[AdminAuth] Email mismatch");
    return null;
  }

  let passwordMatches;

  try {
    passwordMatches = await bcrypt.compare(password, passwordHash);
  } catch {
    console.error("[AdminAuth] Password hash verification failed");
    throw new Error("Password verification failed.");
  }

  if (!passwordMatches) {
    console.error("[AdminAuth] Password mismatch");
    return null;
  }

  console.info("[AdminAuth] Credentials verified");

  return {
    id: "vishishtlabs-admin",
    name: "Vishisht Goyal",
    email: adminEmail,
    role: "admin",
  };
}

    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role;
      }

      return session;
    },
  },
});

