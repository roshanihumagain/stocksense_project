
import Link from "next/link";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f9fc] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-[#17243a]"
        >
          Stock<span className="text-[#087e8b]">Sense</span>
        </Link>

        <div className="mt-8">
          <h1 className="text-3xl font-bold text-[#17243a]">
            Forgot your password?
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            Don&apos;t worry! Enter your registered email address below.
            We&apos;ll help you get back into your account.
          </p>
        </div>

        <div className="mt-8">
          <ForgotPasswordForm />
        </div>

        <p className="mt-6 text-center text-sm text-gray-600">
          Remember your password?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#087e8b] hover:underline"
          >
            Back to Login
          </Link>
        </p>
      </div>
    </main>
  );
}
