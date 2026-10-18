import { NextResponse } from "next/server";
import connectDB from "@/lib/mongoDB";
import Contact from "@/models/contact";


export async function POST(req) {
     try {
        await connectDB();
    
        const body = await req.json();
    
        console.log("POST body:", body);
    
        const contact = await Contact.create(body);
    
        return NextResponse.json(
          {
            success: true,
            Contact,
          },
          { status: 201 }
        );
      }
     catch (error) {
    console.error("POST CONTACT ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }

}
