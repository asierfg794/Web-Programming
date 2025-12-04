import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { getToken } from "next-auth/jwt";

const SECRET = process.env.NEXTAUTH_SECRET;

export async function GET() {
  // Obtener todos los cursos
  const courses = await prisma.course.findMany({
    include: { professor: { select: { email: true } } },
    orderBy: { createdAt: 'desc' }
  });
  return NextResponse.json(courses);
}

export async function POST(request: Request) {
  // Opcional: comprobación de sesión regular
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // >>> MODO FORZADO DE OBTENER EL ID DEL TOKEN JWT <<<
  // @ts-ignore -- IGNORAR el error de tipado en esta línea
  const token = await getToken({ 
    req: request, 
    secret: SECRET,
  });

  // El ID del usuario está en token.id (mapeado en route.ts)
  const userId = token?.id; 

  if (!userId) {
    // Esto significa que la sesión está autenticada, pero el token no tiene el ID (muy raro, pero posible)
    return NextResponse.json({ error: "User ID not found in session token" }, { status: 401 });
  }
  // -------------------------------------------------------------------

  const { title, description, credits } = await request.json();

  try {
    const newCourse = await prisma.course.create({
      data: {
        title,
        description,
        credits: parseInt(credits),
        professorId: userId, // Usamos el ID directamente del token
      },
    });

    return NextResponse.json(newCourse);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to create course" }, { status: 500 });
  }
}