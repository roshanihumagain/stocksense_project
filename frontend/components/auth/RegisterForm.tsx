
"use client";

import { useForm } from "react-hook-form";
import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { RegisterDto } from "@/validators/register.dto";

type RegisterFormData = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>();

  const onSubmit = async (data: RegisterFormData) => {
    const dto = plainToInstance(RegisterDto, data);
    const validationErrors = await validate(dto);

    if (validationErrors.length > 0) {
      validationErrors.forEach((error) => {
        const message = Object.values(error.constraints ?? {})[0];

        if (message) {
          setError(error.property as keyof RegisterFormData, {
            type: "manual",
            message,
          });
        }
      });

      return;
    }

    if (data.password !== data.confirmPassword) {
      setError("confirmPassword", {
        type: "manual",
        message: "Passwords do not match.",
      });
      return;
    }

    alert("Registration successful! Ready to send to backend.");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-medium">Full Name</label>
        <input
          {...register("fullName")}
          placeholder="Enter your full name"
          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-teal-600"
        />
        {errors.fullName && (
          <p className="mt-1 text-sm text-red-600">
            {errors.fullName.message}
          </p>
        )}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">Email Address</label>
        <input
          {...register("email")}
          type="email"
          placeholder="Enter your email"
          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-teal-600"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">Password</label>
        <input
          {...register("password")}
          type="password"
          placeholder="Create a password"
          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-teal-600"
        />
        {errors.password && (
          <p className="mt-1 text-sm text-red-600">
            {errors.password.message}
          </p>
        )}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Confirm Password
        </label>
        <input
          {...register("confirmPassword")}
          type="password"
          placeholder="Confirm your password"
          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-teal-600"
        />
        {errors.confirmPassword && (
          <p className="mt-1 text-sm text-red-600">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-teal-700 px-4 py-3 font-semibold text-white transition hover:bg-teal-800 disabled:opacity-50"
      >
        {isSubmitting ? "Creating Account..." : "Create Account"}
      </button>
    </form>
  );
}
