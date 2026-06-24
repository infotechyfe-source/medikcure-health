import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { userId } = await req.json();

    const admin = await prisma.user.findFirst({
      where: {
        id: userId,
        role: "HOSPITAL_ADMIN",
      },
      include: {
        hospital: true,
      },
    });

    if (!admin) {
      return NextResponse.json(
        {
          success: false,
          message: "Hospital Admin not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      admin,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong.",
      },
      {
        status: 500,
      }
    );
  }
}