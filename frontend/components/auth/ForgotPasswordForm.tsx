
"use client";

import { useForm } from "react-hook-form";
import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { ForgotPasswordDto } from "@/validators/forgot-password.dto";

type ForgotPasswordFormData = {
  email: string;
};

export default function ForgotPasswordForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>();

  const onSubmit = async (data: ForgotPasswordFormData) => {
    const dto = plainToInstance(ForgotPasswordDto, data);
    const validationErrors = await validate(dto);

    if (validationErrors.length > 0) {
      validationErrors.forEach((error) => {
        const message = Object.values(error.constraints ?? {})[0];

        if (message) {
          setError(error.property as keyof ForgotPasswordFormData, {
            type: "manual",
            message,
          });
        }
      });

      return;
    }

    alert("Password reset request is ready to send to backend.");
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
          placeholder="Enter your registered email"
          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-teal-600"
        />

        {errors.email && (
          <p className="mt-1 text-sm text-red-600">
            {errors.email.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-teal-700 px-4 py-3 font-semibold text-white transition hover:bg-teal-800 disabled:opacity-50"
      >
        {isSubmitting ? "Submitting..." : "Reset Password"}
      </button>
    </form>
  );
}
