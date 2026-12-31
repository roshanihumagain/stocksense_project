
"use client";

import { useForm } from "react-hook-form";
import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { LoginDto } from "@/validators/login.dto";

type LoginFormData = {
  email: string;
  password: string;
};

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>();

  const onSubmit = async (data: LoginFormData) => {
    const dto = plainToInstance(LoginDto, data);
    const validationErrors = await validate(dto);

    if (validationErrors.length > 0) {
      validationErrors.forEach((error) => {
        const message = Object.values(error.constraints ?? {})[0];

        if (message) {
          setError(error.property as keyof LoginFormData, {
            type: "manual",
            message,
          });
        }
      });

      return;
    }

    alert("Login successful! Ready to send to backend.");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-medium">
          Email Address
        </label>
        <input
          {...register("email")}
          type="email"
          placeholder="Enter your email"
          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-teal-600"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">Password</label>
        <input
          {...register("password")}
          type="password"
          placeholder="Enter your password"
          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-teal-600"
        />
        {errors.password && (
          <p className="mt-1 text-sm text-red-600">
            {errors.password.message}
          </p>
        )}
      </div>

      <div className="text-right">
        <a
          href="/forget-password"
          className="text-sm font-medium text-teal-700 hover:underline"
        >
          Forgot password?
        </a>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-teal-700 px-4 py-3 font-semibold text-white transition hover:bg-teal-800 disabled:opacity-50"
      >
        {isSubmitting ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}

