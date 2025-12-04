import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";

export async function PUT(request: Request, { params }: { params: { id: string } }) {
    // Aplicamos el hack de resolución de params y desestructuramos el ID
    const { id: rawId } = await params;
    
    // Convertimos el ID a número de forma segura
    const courseId = Number(rawId); 
    
    if (isNaN(courseId) || courseId <= 0) {
        return NextResponse.json({ error: "Invalid course ID for update" }, { status: 400 });
    }

    const { title, description, credits } = await request.json();

    // Comprobación de autorización (Recomendado)
    const session = await getServerSession();
    if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const updatedCourse = await prisma.course.update({
            where: { id: courseId }, // Usamos el ID convertido a Number
            data: { 
                title, 
                description, 
                credits: Number(credits) 
            },
        });
        return NextResponse.json(updatedCourse);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Course not found or failed to update" }, { status: 404 });
    }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  // 1. Obtener la sesión para la comprobación de autorización
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: rawId } = await params;

  //const rawId = params.id;
  
  if (!rawId) {
      // Este catch es para IDs nulos
      return NextResponse.json({ error: "Missing course ID parameter" }, { status: 400 });
  }
  
  // 2. Convertir el ID del parámetro (que es string) a Number
  const courseId = Number(rawId); 

  // 3. Comprobar que la conversión es válida (el error que vemos indica que rawId es inaccesible, dando NaN)
  if (isNaN(courseId) || courseId <= 0) {
    // Si el error persiste, esta línea es la que responde 400.
    return NextResponse.json({ error: "Invalid course ID format or Turbopack bug" }, { status: 400 });
  }

  try {
    await prisma.course.delete({ 
      where: { id: courseId }
    });
    return NextResponse.json({ message: "Course deleted successfully" });
  } catch (error) {
    // Si el curso no existe, Prisma lanza un error.
    return NextResponse.json({ error: "Course not found or could not be deleted" }, { status: 404 });
  }
}