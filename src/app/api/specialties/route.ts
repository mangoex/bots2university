import { NextResponse } from "next/server";
import { getAllSpecialties } from "@/lib/specialties";

export async function GET() {
  try {
    const specialties = getAllSpecialties();
    return NextResponse.json({ specialties });
  } catch (error) {
    console.error("Error listing specialties:", error);
    return NextResponse.json(
      { error: "No se pudieron cargar las especialidades." },
      { status: 500 }
    );
  }
}
