"use client";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const LoginPage = () => {
  const [isShowPassword, setIsShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data) => {
    const { data: response, error } = await authClient.signIn.email({
      email: data.email,
      password: data.password,
      rememberMe: true,
      callbackURL: "/",
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4 mt-4">
      <div className="card w-full max-w-md bg-base-100 shadow-xl p-8 sm:p-10">
        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-base-content">
          Login your account
        </h2>

        {/* Divider */}
        <div className="divider my-6"></div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
          noValidate
        >
          {/* Email Input */}
          <div className="form-control w-full">
            <label className="label pb-1">
              <span className="label-text font-semibold text-base-content">
                Email address
              </span>
            </label>
            <input
              type="email"
              placeholder="Enter your email address"
              className={`input input-bordered w-full bg-base-200/60 focus:bg-base-100 focus:outline-none focus:border-neutral ${
                errors.email ? "input-error" : ""
              }`}
              {...register("email", {
                required: "Email address is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter a valid email address",
                },
              })}
            />
            {errors.email && (
              <span className="label-text-alt text-error mt-1">
                {errors.email.message}
              </span>
            )}
          </div>

          {/* Password Input */}
          <div className="form-control w-full relative">
            <label className="label pb-1">
              <span className="label-text font-semibold text-base-content">
                Password
              </span>
            </label>
            <input
              type={isShowPassword ? "text" : "password"}
              placeholder="Enter your password"
              className={`input input-bordered w-full bg-base-200/60 focus:bg-base-100 focus:outline-none focus:border-neutral ${
                errors.password ? "input-error" : ""
              }`}
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
            />
            <span
              onClick={() => setIsShowPassword(!isShowPassword)}
              className="absolute right-2 top-10 cursor-pointer"
            >
              {isShowPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
            {errors.password && (
              <span className="label-text-alt text-error mt-1">
                {errors.password.message}
              </span>
            )}
          </div>

          {/* Submit Button */}
          <div className="form-control pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-neutral w-full text-base font-medium"
            >
              {isSubmitting ? "Logging in..." : "Login"}
            </button>
          </div>
        </form>

        {/* Register Redirect */}
        <p className="text-center text-sm font-medium text-base-content/70 mt-6">
          Don’t Have An Account ?{" "}
          <Link
            href="/register"
            className="text-error font-semibold hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
