import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

//
// GET ALL HOSPITAL ADMINS
//
export async function GET() {
  try {
    const admins = await prisma.user.findMany({
      where: {
        role: "HOSPITAL_ADMIN",
      },
      include: {
        hospital: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      success: true,
      admins,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch hospital admins.",
      },
      {
        status: 500,
      }
    );
  }
}

//
// CREATE HOSPITAL ADMIN
//
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      fullName,
      email,
      phone,
      password,
      hospitalId,
      isActive,
    } = body;

    if (
      !fullName ||
      !email ||
      !password ||
      !hospitalId
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fill all required fields.",
        },
        {
          status: 400,
        }
      );
    }

    //
    // Check email already exists
    //

    const existingUser =
      await prisma.user.findUnique({
        where: {
          email,
        },
      });

    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          message: "Email already exists.",
        },
        {
          status: 409,
        }
      );
    }

    //
    // Check hospital exists
    //

    const hospital =
      await prisma.hospital.findUnique({
        where: {
          id: Number(hospitalId),
        },
      });

    if (!hospital) {
      return NextResponse.json(
        {
          success: false,
          message: "Hospital not found.",
        },
        {
          status: 404,
        }
      );
    }

    //
    // Prevent duplicate hospital admin
    //

    const alreadyAssigned =
      await prisma.user.findFirst({
        where: {
          hospitalId: Number(hospitalId),
          role: "HOSPITAL_ADMIN",
        },
      });

    if (alreadyAssigned) {
      return NextResponse.json(
        {
          success: false,
          message:
            "This hospital already has an administrator.",
        },
        {
          status: 409,
        }
      );
    }

    //
    // Hash Password
    //

    const hashedPassword =
      await bcrypt.hash(password, 10);

    //
    // Create User
    //

    const admin = await prisma.user.create({
      data: {
        fullName,
        email,
        password: hashedPassword,
        phone,
        role: "HOSPITAL_ADMIN",
        hospitalId: Number(hospitalId),
        isActive,
      },
      include: {
        hospital: true,
      },
    });

    return NextResponse.json({
      success: true,
      message:
        "Hospital Admin created successfully.",
      admin,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to create Hospital Admin.",
      },
      {
        status: 500,
      }
    );
  }
}