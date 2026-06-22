import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

// ===============================
// GET SINGLE USER
// ===============================
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const user = await prisma.user.findUnique({
      where: {
        id: Number(id),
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

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      user,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch user.",
      },
      {
        status: 500,
      }
    );
  }
}

// ===============================
// UPDATE USER
// ===============================
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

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

    const existingUser = await prisma.user.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!existingUser) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found.",
        },
        {
          status: 404,
        }
      );
    }

    // Check duplicate email
    const duplicateEmail = await prisma.user.findFirst({
      where: {
        email,
        NOT: {
          id: Number(id),
        },
      },
    });

    if (duplicateEmail) {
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

    const updateData: any = {
      fullName,
      email,
      phone: phone || null,
      role,
      hospitalId: hospitalId ? Number(hospitalId) : null,
      profileImage: profileImage || null,
      isActive,
    };

    // Only update password if one is provided
    if (password && password.trim() !== "") {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await prisma.user.update({
      where: {
        id: Number(id),
      },
      data: updateData,
      include: {
        hospital: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      message: "User updated successfully.",
      user: updatedUser,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to update user.",
      },
      {
        status: 500,
      }
    );
  }
}

// ===============================
// DELETE USER
// ===============================
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const user = await prisma.user.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found.",
        },
        {
          status: 404,
        }
      );
    }

    // Prevent deleting the only Super Admin (optional safeguard)
    if (user.role === "SUPER_ADMIN") {
      const superAdminCount = await prisma.user.count({
        where: {
          role: "SUPER_ADMIN",
        },
      });

      if (superAdminCount <= 1) {
        return NextResponse.json(
          {
            success: false,
            message:
              "Cannot delete the last Super Admin.",
          },
          {
            status: 400,
          }
        );
      }
    }

    await prisma.user.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      success: true,
      message: "User deleted successfully.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to delete user.",
      },
      {
        status: 500,
      }
    );
  }
}