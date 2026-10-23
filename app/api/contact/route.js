
import { NextResponse } from "next/server";
import connectDB from "@/lib/mongoDB";
import Contact from "@/models/contact";

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();
    const contact = await Contact.create(body);

    return NextResponse.json(
      { success: true, contact },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST CONTACT ERROR:", error);

    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectDB();

    const contacts_messages = await Contact.find({})
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      contacts_messages,
    });
  } catch (error) {
    console.error("GET CONTACT ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch contact messages",
      },
      { status: 500 }
    );
  }
}
