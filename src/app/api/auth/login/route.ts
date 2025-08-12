import { NextResponse, NextRequest} from "next/server";
import { user } from "@/lib/user/user";
import bcryptjs from "bcryptjs";
import { connectToDatabase } from "@/lib/db";
import  jwt from "jsonwebtoken"; // Import the JWT library
import {cookies} from "next/headers";



export async function POST(req:NextRequest){
    const {email, password} = await req.json();
    try{
        await connectToDatabase();
        
        // Check if user exists
        const existingUser = await user.findOne({email});
        if(!existingUser){
            return NextResponse.json({message:"User not found"}, {status:404});
        }
        // Check if password is correct
        const isPasswordCorrect = await bcryptjs.compare(password, existingUser.password);
        if(!isPasswordCorrect){
            return NextResponse.json({message:"Invalid password"}, {status:401});
        }
        const token_data={
            email:existingUser.email,
            id:existingUser._id.toString()
        }
        // generate jwt token 
        const token = await jwt.sign(token_data,process.env.JWT_SECRET!,{
            expiresIn:"1hr"
        })


        const response =NextResponse.json({message:"Login successful"}, {status:200});
        // Set the token in the response cookies
        response.cookies.set({
            name:"token",
            value:token,
            httpOnly:true, // Make the cookie HTTP-only for security
            secure:true,
            maxAge: 60 * 60 * 1000, // 1 hour in milliseconds
            sameSite:"strict", // Set SameSite attribute for CSRF protection , croos-site request forgery 
        })

    }
    catch(err:any){
        console.error("Error in login:", err.message);
        return NextResponse.json({message:"Internal server error"}, {status:500});
    }
    
}