import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

// ===========================
// GET ALL USERS
// ===========================
export async function GET() {
  try {
    const users = await prisma.user.findMany({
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
      users,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch users.",
      },
      {
        status: 500,
      }
    );
  }
}

// ===========================
// CREATE USER
// ===========================
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      fullName,
      email,
      password,
      phone,
      role,
      hospitalId,
      profileImage,
      isActive,
    } = body;

    // Validation
    if (!fullName || !email || !password || !role) {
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

    // Check duplicate email
    const existingUser = await prisma.user.findUnique({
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

    // Validate hospital if provided
    if (hospitalId) {
      const hospital = await prisma.hospital.findUnique({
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
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        fullName,
        email,
        password: hashedPassword,
        phone: phone || null,
        profileImage: profileImage || null,
        role,
        hospitalId: hospitalId
          ? Number(hospitalId)
          : null,
        isActive:
          typeof isActive === "boolean"
            ? isActive
            : true,
      },
      include: {
        hospital: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "User created successfully.",
        user,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to create user.",
      },
      {
        status: 500,
      }
    );
  }
}