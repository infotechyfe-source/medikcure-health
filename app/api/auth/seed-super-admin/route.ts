import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { prisma } from "@/lib/prisma";
import { Role } from "@prisma/client";

export async function GET() {
  try {
    // Check if Super Admin already exists
    const existingAdmin = await prisma.user.findFirst({
      where: {
        role: Role.SUPER_ADMIN,
      },
    });

    if (existingAdmin) {
      return NextResponse.json(
        {
          success: false,
          message: "Super Admin already exists",
        },
        { status: 200 }
      );
    }

    // Hash Password
    const hashedPassword = await bcrypt.hash(
      "Admin@123",
      10
    );

    // Create Super Admin
    const superAdmin = await prisma.user.create({
      data: {
        fullName: "Super Admin",
        email: "admin@medikurehealth.com",
        password: hashedPassword,
        role: Role.SUPER_ADMIN,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Super Admin created successfully",
        user: {
          id: superAdmin.id,
          fullName: superAdmin.fullName,
          email: superAdmin.email,
          role: superAdmin.role,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 }
    );
  }
}