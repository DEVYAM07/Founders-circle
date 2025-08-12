import {NextResponse,NextRequest} from "next/server";
import { profile} from "@/lib/profile/profile";
import { connectToDatabase } from "@/lib/db";

export async function POST(req: NextRequest) {
    const { name, companyOrUniversity, idea, interest } = await req.json();

    try {
        await connectToDatabase();

        const newProfile = new profile({
            name,
            companyOrUniversity,
            idea,
            interest
        });

        await newProfile.save(); // this is used to save the profile to the database

        return NextResponse.json({ message: "Profile created successfully" }, { status: 201 });
    } catch (err: any) {
        console.error("Error in profile creation:", err.message);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

