import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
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

    // Required validation
    if (!name || name.trim() === "") {
      return NextResponse.json(
        {
          success: false,
          message: "Hospital name is required.",
        },
        { status: 400 }
      );
    }

    // Check duplicate email
    if (email) {
      const existingHospital = await prisma.hospital.findUnique({
        where: {
          email,
        },
      });

      if (existingHospital) {
        return NextResponse.json(
          {
            success: false,
            message: "Hospital email already exists.",
          },
          { status: 409 }
        );
      }
    }

    const hospital = await prisma.hospital.create({
      data: {
        name,
        email: email || null,
        phone: phone || null,
        address: address || null,
        city: city || null,
        state: state || null,
        country: country || null,
        postalCode: postalCode || null,
        website: website || null,
        logo: logo || null,
        licenseNumber: licenseNumber || null,
        gstNumber: gstNumber || null,
        isActive: isActive ?? true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Hospital created successfully.",
        hospital,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create Hospital Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong.",
      },
      { status: 500 }
    );
  }
}

// Optional: Get all hospitals
export async function GET() {
  try {
    const hospitals = await prisma.hospital.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      success: true,
      hospitals,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch hospitals.",
      },
      { status: 500 }
    );
  }
}