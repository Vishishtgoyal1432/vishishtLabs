
// import { NextResponse } from "next/server";
// import connectDB from "@/lib/mongoDB";
// import Project from "@/models/project";

// // GET: Fetch all projects
// export async function GET() {
//   try {
//     await connectDB();

//     const projects = await Project.find();

//     return NextResponse.json({
//       success: true,
//       projects,
//     });
//   } catch (error) {
//     return NextResponse.json(
//       {
//         success: false,
//         message: "Failed to fetch projects",
//       },
//       { status: 500 }
//     );
//   }
// }

// // POST: Create a new project
// export async function POST(request) {
//   try {
//     await connectDB();

//     const body = await request.json();

//     const project = await Project.create(body);

//     return NextResponse.json(
//       {
//         success: true,
//         message: "Project created successfully",
//         project,
//       },
//       { status: 201 }
//     );
//   } catch (error) {
//     return NextResponse.json(
//       {
//         success: false,
//         message: "Failed to create project",
//       },
//       { status: 500 }
//     );
//   }
// }


import { NextResponse } from "next/server";
import connectDB from "@/lib/mongoDB";
import Project from "@/models/project";

export async function POST(req) {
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