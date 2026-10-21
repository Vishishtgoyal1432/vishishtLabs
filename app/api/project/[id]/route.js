import { NextResponse } from "next/server";
import connectDB from "@/lib/mongoDB";
import Project from "@/models/project";
import mongoose from "mongoose";
import { auth } from "@/auth";

const editableFields = [
  "title",
  "slug",
  "description",
  "category",
  "techStack",
  "image",
  "github",
  "live",
  "featured",
  "year",
];

// GET: Fetch one project by ID
export async function GET(request, { params }) {
  try {
    await connectDB();

    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid project ID" },
        { status: 400 }
      );
    }

    const project = await Project.findById(id);

    if (!project) {
      return NextResponse.json(
        { success: false, message: "Project not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      project,
    });
  } catch (error) {
    console.error("GET project error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch project" },
      { status: 500 }
    );
  }
}

// PATCH: Update a project
export async function PATCH(request, { params }) {
  try {
    const session = await auth();

    if (!session?.user || session.user.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 }
      );
    }

    await connectDB();

    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid project ID" },
        { status: 400 }
      );
    }

    const body = await request.json();

    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid request body" },
        { status: 400 }
      );
    }

    // Only allow known project fields to be changed.
    const updates = Object.fromEntries(
      Object.entries(body).filter(([key]) =>
        editableFields.includes(key)
      )
    );

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { success: false, message: "No valid fields to update" },
        { status: 400 }
      );
    }

    if (
      "title" in updates &&
      typeof updates.title !== "string"
    ) {
      return NextResponse.json(
        { success: false, message: "Title must be a string" },
        { status: 400 }
      );
    }

    if (
      "techStack" in updates &&
      (!Array.isArray(updates.techStack) ||
        !updates.techStack.every(
          (tech) => typeof tech === "string"
        ))
    ) {
      return NextResponse.json(
        { success: false, message: "Tech stack must be an array of strings" },
        { status: 400 }
      );
    }

    if (
      "featured" in updates &&
      typeof updates.featured !== "boolean"
    ) {
      return NextResponse.json(
        { success: false, message: "Featured must be a boolean" },
        { status: 400 }
      );
    }

    if (
      "year" in updates &&
      (!Number.isInteger(Number(updates.year)) ||
        Number(updates.year) < 2000 ||
        Number(updates.year) > 2100)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid project year" },
        { status: 400 }
      );
    }

    if ("year" in updates) {
      updates.year = Number(updates.year);
    }

    const project = await Project.findByIdAndUpdate(
      id,
      { $set: updates },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!project) {
      return NextResponse.json(
        { success: false, message: "Project not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Project updated successfully",
      project,
    });
  } catch (error) {
    console.error("PATCH project error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to update project" },
      { status: 500 }
    );
  }
}

// DELETE: Remove a project from MongoDB
export async function DELETE(request, { params }) {
  try {
    const session = await auth();

    if (!session?.user || session.user.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 }
      );
    }

    await connectDB();

    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid project ID" },
        { status: 400 }
      );
    }

    const project = await Project.findByIdAndDelete(id);

    if (!project) {
      return NextResponse.json(
        { success: false, message: "Project not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Project deleted successfully",
      project,
    });
  } catch (error) {
    console.error("DELETE project error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete project" },
      { status: 500 }
    );
  }
}