
import Link from "next/link";

const features = [
  {
    number: "01",
    icon: "📦",
    title: "Inventory Tracking",
    description:
      "Keep track of your products, stock levels and inventory movements in one place.",
  },
  {
    number: "02",
    icon: "📊",
    title: "Smart Analytics",
    description:
      "Understand your business performance with clear insights and useful reports.",
  },
  {
    number: "03",
    icon: "🔔",
    title: "Stock Alerts",
    description:
      "Stay informed when products are running low and avoid unexpected shortages.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f9fc] text-[#17243a]">
      {/* Navigation */}
      <nav className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#087e8b] text-xl font-bold text-white">
              S
            </div>
            <span className="text-xl font-bold tracking-tight">
              Stock<span className="text-[#087e8b]">Sense</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="hover:text-[#087e8b]">
              Features
            </a>
            <a href="#about" className="hover:text-[#087e8b]">
              About
            </a>
            <a href="#contact" className="hover:text-[#087e8b]">
              Contact
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 hover:text-[#087e8b] sm:block"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="rounded-lg bg-[#087e8b] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#066773]"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#e0f4f3] px-4 py-2 text-sm font-semibold text-[#087e8b]">
            <span className="h-2 w-2 rounded-full bg-[#087e8b]" />
            Smarter Inventory. Better Business.
          </div>

          <h1 className="max-w-xl text-5xl leading-tight font-bold tracking-tight text-[#17243a] md:text-6xl">
            Take control of your{" "}
            <span className="text-[#087e8b]">inventory.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
            Manage your stock, monitor products and make smarter business
            decisions with StockSense. Everything your inventory needs,
            all in one place.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/register"
              className="rounded-lg bg-[#087e8b] px-7 py-3.5 font-semibold text-white shadow-lg shadow-teal-900/15 transition hover:-translate-y-0.5 hover:bg-[#066773]"
            >
              Start Managing →
            </Link>

            <Link
              href="/login"
              className="rounded-lg border border-slate-300 bg-white px-7 py-3.5 font-semibold text-[#17243a] transition hover:border-[#087e8b] hover:text-[#087e8b]"
            >
              Sign In
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-500">
            <span>✓ Easy to manage</span>
            <span>✓ Organized inventory</span>
            <span>✓ Smart insights</span>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-200/70 md:p-7">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Overview
              </p>
              <h2 className="mt-1 text-xl font-bold">Dashboard</h2>
            </div>
            <span className="rounded-lg bg-[#e0f4f3] px-3 py-2 text-xs font-semibold text-[#087e8b]">
              Live Preview
            </span>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-[#f1f6fa] p-4">
              <p className="text-xs font-medium text-slate-500">
                Total Products
              </p>
              <p className="mt-3 text-3xl font-bold">1,248</p>
              <p className="mt-2 text-xs text-[#087e8b]">
                Inventory items
              </p>
            </div>

            <div className="rounded-xl bg-[#e8f7f4] p-4">
              <p className="text-xs font-medium text-slate-500">
                Stock Available
              </p>
              <p className="mt-3 text-3xl font-bold">986</p>
              <p className="mt-2 text-xs text-[#087e8b]">
                Items in stock
              </p>
            </div>

            <div className="rounded-xl bg-[#fff5e9] p-4">
              <p className="text-xs font-medium text-slate-500">
                Low Stock
              </p>
              <p className="mt-3 text-3xl font-bold">18</p>
              <p className="mt-2 text-xs text-amber-700">
                Needs attention
              </p>
            </div>

            <div className="rounded-xl bg-[#f1f0fc] p-4">
              <p className="text-xs font-medium text-slate-500">
                Categories
              </p>
              <p className="mt-3 text-3xl font-bold">24</p>
              <p className="mt-2 text-xs text-indigo-600">
                Organized products
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-slate-100 p-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Inventory Activity</h3>
              <span className="text-xs text-slate-400">This week</span>
            </div>

            <div className="mt-6 flex h-28 items-end justify-around gap-3">
              {[45, 70, 55, 85, 62, 95, 75].map((height, index) => (
                <div
                  key={index}
                  className="w-full rounded-t-md bg-[#087e8b]"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>

            <div className="mt-3 flex justify-between text-xs text-slate-400">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-widest text-[#087e8b] uppercase">
              What We Offer
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Everything you need to manage your stock
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              Simplify daily inventory operations with tools designed
              to help your business stay organized.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="rounded-2xl border border-slate-200 bg-[#f9fbfd] p-8 transition hover:-translate-y-1 hover:border-[#087e8b] hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{feature.icon}</span>
                  <span className="text-sm font-semibold text-slate-300">
                    {feature.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold">
                  {feature.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-500">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / CTA */}
      <section id="about" className="px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-[#17243a] px-8 py-16 text-center text-white md:px-16">
          <p className="text-sm font-semibold tracking-widest text-[#55d5c9] uppercase">
            Make Inventory Simple
          </p>

          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Ready to organize your business?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">
            Get started with StockSense and experience a smarter
            approach to inventory management.
          </p>

          <Link
            href="/register"
            className="mt-8 inline-block rounded-lg bg-[#087e8b] px-8 py-3.5 font-semibold text-white transition hover:bg-[#0b9aa5]"
          >
            Create Your Account →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center">
          <p className="text-lg font-bold">
            Stock<span className="text-[#087e8b]">Sense</span>
          </p>

          <p className="text-sm text-slate-500">
            © 2026 StockSense. All rights reserved.
          </p>

          <div className="flex gap-5 text-sm text-slate-500">
            <Link href="/login" className="hover:text-[#087e8b]">
              Login
            </Link>
            <Link href="/register" className="hover:text-[#087e8b]">
              Register
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
