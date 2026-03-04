"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useState } from "react";
import Button from "@/app/components/Button";
import Card from "@/app/components/Card";
import { useAuth } from "@/app/hooks/useAuth";

const VALID_EMAIL = "test@dreamers.com";
const VALID_PASSWORD = "dreamers123";

export default function Login() {
  const router = useRouter();
  const { login } = useAuth();
  const [loginError, setLoginError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data: any) => {
    if (data.email === VALID_EMAIL && data.password === VALID_PASSWORD) {
      login();
      router.push("/home");
    } else {
      setLoginError("Invalid email or password.");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <h2 className="text-4xl font-bold mt-4 mb-10 text-black text-center">Login</h2>
        {loginError && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {loginError}
          </div>
        )}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <h2 className="text-md ml-2 mb-2 text-black">Email</h2>
            <input
              type="email"
              {...register("email", { required: true })}
              placeholder="Enter your email"
              className="text-black w-full px-4 py-2 border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-(--primary-light) placeholder:contrast-0"
            />
            {errors.email && (
              <span className="text-red-500 text-sm">Email is mandatory</span>
            )}
          </div>

          <div>
            <h2 className="text-md ml-2 mb-2 text-black">Password</h2>
            <input
              type="password"
              {...register("password", { required: true })}
              placeholder="Enter your password"
              className="text-black w-full px-4 py-2 border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-(--primary-light) placeholder:contrast-0"
            />
            {errors.password && (
              <span className="text-red-500 text-sm">
                Password is mandatory
              </span>
            )}
            <Link href="/forgot-password" className="text-xs text-right block mt-1 mb-2 text-gray-600 hover:text-(--primary-light)">Forgot your password?</Link>
          </div>

          <Button type="submit" variant="primary">
            Login
          </Button>
        </form>
      </Card>
    </div>
  );
}
