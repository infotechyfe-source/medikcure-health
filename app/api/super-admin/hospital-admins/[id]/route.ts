import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

// ==================================
// GET SINGLE HOSPITAL ADMIN
// ==================================
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const admin = await prisma.user.findFirst({
      where: {
        id: Number(id),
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
        {
          status: 404,
        }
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

// ==================================
// UPDATE HOSPITAL ADMIN
// ==================================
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
      phone,
      password,
      hospitalId,
      isActive,
    } = body;

    const admin = await prisma.user.findFirst({
      where: {
        id: Number(id),
        role: "HOSPITAL_ADMIN",
      },
    });

    if (!admin) {
      return NextResponse.json(
        {
          success: false,
          message: "Hospital Admin not found.",
        },
        {
          status: 404,
        }
      );
    }

    // Email duplicate check
    const emailExists = await prisma.user.findFirst({
      where: {
        email,
        NOT: {
          id: Number(id),
        },
      },
    });

    if (emailExists) {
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

    // Check hospital exists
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

    // Prevent assigning two admins to same hospital
    const anotherAdmin = await prisma.user.findFirst({
      where: {
        hospitalId: Number(hospitalId),
        role: "HOSPITAL_ADMIN",
        NOT: {
          id: Number(id),
        },
      },
    });

    if (anotherAdmin) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Selected hospital already has another administrator.",
        },
        {
          status: 409,
        }
      );
    }

    let hashedPassword = admin.password;

    if (password && password.trim() !== "") {
      hashedPassword = await bcrypt.hash(password, 10);
    }

    const updated = await prisma.user.update({
      where: {
        id: Number(id),
      },
      data: {
        fullName,
        email,
        phone,
        password: hashedPassword,
        hospitalId: Number(hospitalId),
        isActive,
      },
      include: {
        hospital: true,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Hospital Admin updated successfully.",
      admin: updated,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to update Hospital Admin.",
      },
      {
        status: 500,
      }
    );
  }
}

// ==================================
// DELETE HOSPITAL ADMIN
// ==================================
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const admin = await prisma.user.findFirst({
      where: {
        id: Number(id),
        role: "HOSPITAL_ADMIN",
      },
    });

    if (!admin) {
      return NextResponse.json(
        {
          success: false,
          message: "Hospital Admin not found.",
        },
        {
          status: 404,
        }
      );
    }

    await prisma.user.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Hospital Admin deleted successfully.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to delete Hospital Admin.",
      },
      {
        status: 500,
      }
    );
  }
}