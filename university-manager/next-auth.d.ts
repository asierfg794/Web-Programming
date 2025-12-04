// next-auth.d.ts

import NextAuth, { DefaultSession, DefaultUser } from "next-auth";
import { JWT } from "next-auth/jwt";

// 1. Extender el tipo del Token JWT
declare module "next-auth/jwt" {
  interface JWT {
    id: string; // Asegura que el token tenga un 'id'
  }
}

// 2. Extender el tipo de la Sesión del usuario
declare module "next-auth" {
  interface Session {
    user: {
      id: string; // Asegura que session.user tenga un 'id'
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    id: string; // Asegura que el objeto User tenga un 'id'
  }
}