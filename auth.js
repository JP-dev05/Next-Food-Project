import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import sql from "better-sqlite3";

const db = sql("meals.db");

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      async authorize(credentials) {
        const user = db
          .prepare("SELECT * FROM users WHERE email = ?")
          .get(credentials.email);

        console.log("User found in DB:", user);

        if (!user) {
          return null;
        }

        // 2. verifica password
        const isPasswordCorrect = bcrypt.compareSync(
          credentials.password,
          user.password,
        );

        if (!isPasswordCorrect) {
          return null; // password sbagliata
        }

        // 3. Return user data
        return {
          id: user.id,
          name: user.name,
          email: user.email,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.id = Number(user.id);
      return token;
    },
    async session({ session, token }) {
      session.user.id = token.id;
      return session;
    },
  },
});
