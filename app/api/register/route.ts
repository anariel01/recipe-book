import User from "@/models/User";
import connectToDatabase from "@/lib/mongodb";
import bcrypt from "bcrypt";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    connectToDatabase();
    const { name, email, password } = await request.json();
    const userExistense = await User.findOne({ email });
    if (userExistense) {
      return NextResponse.json({ error: "User already existed" });
    }

    const hashPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      name,
      email,
      password: hashPassword,
    });
    await newUser.save();
    return NextResponse.json({ message: "User Registered", status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Server error", status: 500 });
  }
}
