import User from "@/models/User";
import connectToDatabase from "@/lib/mongodb";
import bcrypt from "bcrypt";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    connectToDatabase();
    const { email, password } = await request.json();
    const userExistense = await User.findOne({ email });
    if (!userExistense) {
      return NextResponse.json({ error: "User not existed" });
    }

    const checkPassword = await bcrypt.compare(
      password,
      userExistense.password
    );

    if (!userExistense) {
      return NextResponse.json({ error: "Wrong password", status: 404 });
    }

    return NextResponse.json({ message: "success", status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Server error", status: 500 });
  }
}
