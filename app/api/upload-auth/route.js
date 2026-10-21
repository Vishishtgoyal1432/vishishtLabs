import { auth } from "@/auth";
import { getUploadAuthParams } from "@imagekit/next/server";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const session = await auth();

        // Require an authenticated user.
        // We'll add your specific admin-role check here.
        if (!session?.user) {
            return NextResponse.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
            );
        }
        const { token, expire, signature } =
            getUploadAuthParams({
                privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
                publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
            });

        return NextResponse.json({
            token,
            expire,
            signature,
            publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
        });
    } catch (error) {
        console.error("Upload authorization error:", error);

        return NextResponse.json(
            { success: false, message: "Could not authorize upload" },
            { status: 500 }
        );
    }
}