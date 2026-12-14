"use client";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const RegisterPage = () => {
  const [isShowPassword, setIsShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      photoURL: "",
      email: "",
      password: "",
      acceptTerms: false,
    },
  });

  const onSubmit = async (data) => {
    // console.log(data);
    const { name, photoURL, email, password, acceptTerms } = data;

    const { data: response, error } = await authClient.signUp.email({
      name: name, // required, The name of the user.
      email: email, // required, The email address of the user.
      password: password, // required, The password of the user. It should be at least 8 characters long and max 128 by default.
      image: photoURL, // An optional profile image of the user.
      acceptTerms: acceptTerms,
      callbackURL: "/",
    });
    // console.log(response, error);

    if (error) {
      alert(error.message);
    }
    if (response) {
      alert("Signup successful");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4 py-10 mt-4">
      <div className="card w-full max-w-md bg-base-100 shadow-xl p-8 sm:p-10">
        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-base-content">
          Register your account
        </h2>

        {/* Divider */}
        <div className="divider my-6"></div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
          noValidate
        >
          {/* Name Input */}
          <div className="form-control w-full">
            <label className="label pb-1">
              <span className="label-text font-semibold text-base-content">
                Your name
              </span>
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className={`input input-bordered w-full bg-base-200/60 focus:bg-base-100 focus:outline-none focus:border-neutral ${
                errors.name ? "input-error" : ""
              }`}
              {...register("name", {
                required: "Your name is required",
                minLength: {
                  value: 2,
                  message: "Name must be at least 2 characters",
                },
              })}
            />
            {errors.name && (
              <span className="label-text-alt text-error mt-1">
                {errors.name.message}
              </span>
            )}
          </div>

          {/* Photo URL Input */}
          <div className="form-control w-full">
            <label className="label pb-1">
              <span className="label-text font-semibold text-base-content">
                Photo URL
              </span>
            </label>
            <input
              type="url"
              placeholder="Enter your photo URL"
              className={`input input-bordered w-full bg-base-200/60 focus:bg-base-100 focus:outline-none focus:border-neutral ${
                errors.photoURL ? "input-error" : ""
              }`}
              {...register("photoURL", {
                required: "Photo URL is required",
                pattern: {
                  value: /^https?:\/\/.+/i,
                  message:
                    "Please enter a valid URL starting with http:// or https://",
                },
              })}
            />
            {errors.photoURL && (
              <span className="label-text-alt text-error mt-1">
                {errors.photoURL.message}
              </span>
            )}
          </div>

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

          {/* Accept Term & Conditions Checkbox */}
          <div className="form-control">
            <label className="label cursor-pointer justify-start gap-3">
              <input
                type="checkbox"
                className={`checkbox checkbox-neutral checkbox-sm ${
                  errors.acceptTerms ? "checkbox-error" : ""
                }`}
                {...register("acceptTerms", {
                  required: "You must accept Term & Conditions",
                })}
              />
              <span className="label-text text-sm text-base-content/80">
                Accept{" "}
                <Link
                  href="/terms"
                  className="text-neutral font-semibold hover:underline"
                >
                  Term &amp; Conditions
                </Link>
              </span>
            </label>
            {errors.acceptTerms && (
              <span className="label-text-alt text-error mt-1">
                <br />
                {errors.acceptTerms.message}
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
              {isSubmitting ? "Registering..." : "Register"}
            </button>
          </div>
        </form>

        {/* Login Redirect */}
        <p className="text-center text-sm font-medium text-base-content/70 mt-6">
          Already Have An Account ?{" "}
          <Link
            href="/login"
            className="text-error font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
