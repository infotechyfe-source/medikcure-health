import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// ===============================
// GET SINGLE HOSPITAL
// ===============================
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const hospital = await prisma.hospital.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!hospital) {
      return NextResponse.json(
        {
          success: false,
          message: "Hospital not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      hospital,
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

// ===============================
// UPDATE HOSPITAL
// ===============================
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const body = await req.json();

    const {
      name,
      email,
      phone,
      address,
      city,
      state,
      country,
      postalCode,
      website,
      logo,
      licenseNumber,
      gstNumber,
      isActive,
    } = body;

    const hospital = await prisma.hospital.findUnique({
      where: {
        id: Number(id),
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

    // Check duplicate email
    if (email) {
      const existing = await prisma.hospital.findFirst({
        where: {
          email,
          NOT: {
            id: Number(id),
          },
        },
      });

      if (existing) {
        return NextResponse.json(
          {
            success: false,
            message: "Hospital email already exists.",
          },
          {
            status: 409,
          }
        );
      }
    }

    const updatedHospital =
      await prisma.hospital.update({
        where: {
          id: Number(id),
        },
        data: {
          name,
          email,
          phone,
          address,
          city,
          state,
          country,
          postalCode,
          website,
          logo,
          licenseNumber,
          gstNumber,
          isActive,
        },
      });

    return NextResponse.json({
      success: true,
      message: "Hospital updated successfully.",
      hospital: updatedHospital,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to update hospital.",
      },
      {
        status: 500,
      }
    );
  }
}

// ===============================
// DELETE HOSPITAL
// ===============================
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const hospital = await prisma.hospital.findUnique({
      where: {
        id: Number(id),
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

    // Check if hospital has users
    const users = await prisma.user.count({
      where: {
        hospitalId: Number(id),
      },
    });

    if (users > 0) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Cannot delete hospital because users are assigned to it.",
        },
        {
          status: 400,
        }
      );
    }

    await prisma.hospital.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Hospital deleted successfully.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to delete hospital.",
      },
      {
        status: 500,
      }
    );
  }
}