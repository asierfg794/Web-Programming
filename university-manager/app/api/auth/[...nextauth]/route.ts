import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = await prisma.user.findUnique({
          where: { email: credentials.email }
        });

        if (!user) return null;

        const passwordMatch = await bcrypt.compare(credentials.password, user.password);

        if (!passwordMatch) return null;

        return { id: user.id.toString(), name: user.name, email: user.email };
      }
    })
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    // 1. JWT Callback: Cuando el token es creado o actualizado
    async jwt({ token, user }) {
        if (user) {
            // Añade el ID de la base de datos al token JWT
            token.id = user.id; 
        }
        return token;
    },
    // 2. Session Callback: Cuando la sesión es solicitada
    async session({ session, token }) {
      if (session?.user && token?.id) {
        // Asegura que el ID (que ahora es un String) se adjunta a la sesión del usuario
        // @ts-ignore
        session.user.id = token.id; 
      }
      return session;
    },
  }
});

export { handler as GET, handler as POST };