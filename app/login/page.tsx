"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const response = await axios.post("/api/login", {
      email,
      password,
    });
    if (response.data.status === 201) {
      router.push("/home");
    }
  };
  return (
    <div className="flex justify-center items-center h-screen">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded shadow-md w-96"
      >
        <h1 className="text-2xl font-bold mb-6">Login</h1>
        <div className="mb-4">
          <label className="block text-gray-700">Email</label>
          <input
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            type="email"
            placeholder="Enter email"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Password</label>
          <input
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            type="password"
            placeholder="*****"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
        >
          Login
        </button>
        <p className="mt-2">
          Don&#39;t have an account?{" "}
          <span
            onClick={() => router.push("/")}
            className="cursor-pointer hover:underline"
          >
            Sign Up
          </span>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
