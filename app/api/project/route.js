

import { NextResponse } from "next/server";
import connectDB from "@/lib/mongoDB";
import Project from "@/models/project";
import {auth} from  "@/auth";



export async function POST(req) {
   const session = await auth();
    if (!session?.user || session.user.role !== "admin") {
    return NextResponse.json(
      { success: false, message: "Forbidden" },
      { status: 403 }
    );
  }
  try {
    await connectDB();

    const body = await req.json();

    console.log("POST body:", body);

    const project = await Project.create(body);

    return NextResponse.json(
      {
        success: true,
        project,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST PROJECT ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}
export async function GET() {
  try {
    await connectDB();

    const projects = await Project.find().sort({ order: 1 });

    return NextResponse.json({
      success: true,
      projects,
    });
  } catch (error) {
    console.error("GET projects error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch projects",
      },
      { status: 500 }
    );
  }
}