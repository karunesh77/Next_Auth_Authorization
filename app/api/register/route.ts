import { NextRequest, NextResponse } from "next/server";
import { User } from "@/models/userModel";
import bcrypt from "bcryptjs";
import {connectDB} from "@/lib/dbConnect";
export async function POST(req: NextRequest) {

 

  const { username, email, password } = await req.json();

  try {
    
    await connectDB();
  
    if (!username || !email || !password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }
  
    const existUser = await User.findOne({ email });
    if (existUser) {
      return NextResponse.json({ message: "User already exists" }, { status: 200 });
    }
  
    const hashedPassword = await bcrypt.hash(password, 10);
  
    const user = await User.create({
      username,
      email,
  
      password: hashedPassword,
    });
    return NextResponse.json(
      { message: "User Register successfully !!", 
        status: 200,
        user: user ,
      },
      { status: 201 }
    );
  } catch (error) {
    console.log("error", error);
    return NextResponse.json({ error: "Something went wrong with the server" }, { status: 500 });
  }
}
