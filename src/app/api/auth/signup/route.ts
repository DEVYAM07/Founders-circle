import {NextResponse,NextRequest} from "next/server";
import {user} from "@/lib/user/user"; 
import bcryptjs from "bcryptjs";
import { connectToDatabase } from "@/lib/db";


export async function POST(req:NextRequest){
    const {email,password} = await req.json();

    try{
        await connectToDatabase( );

        const existingUser = await user.findOne({email});
        if(existingUser){
            return NextResponse.json({message:"User already exists"}, {status:400});
        }
        const hashedPassword = await bcryptjs.hash(password, 10);

        const newUser = new user({
            email:email,
            password: hashedPassword
        });
        await newUser.save();

        return NextResponse.json({message:"User created successfully"}, {status:201});





    }
    catch(err:any){
        console.error("Error in signup:", err.message);
        return NextResponse.json({message:"Internal server error"}, {status:500});
    }

}