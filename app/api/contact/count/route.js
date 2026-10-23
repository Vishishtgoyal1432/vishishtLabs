
import { NextResponse } from "next/server";
import connectDB from "@/lib/mongoDB";
import Contact from "@/models/contact";

export async function GET() {
  try {
    await connectDB();

    const count = await Contact.countDocuments();

    return NextResponse.json({
      success: true,
      count,
    });
  } catch (error) {
    console.error("GET CONTACT COUNT ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to count messages",
      },
      { status: 500 }
    );
  }
}
