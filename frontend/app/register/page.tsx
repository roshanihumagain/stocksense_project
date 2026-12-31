
import Link from "next/link";
import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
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
            Create your account
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Join StockSense and manage your inventory smarter.
          </p>
        </div>

        <div className="mt-8">
          <RegisterForm />
        </div>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#087e8b] hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
