import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-screen bg-white text-gray-900">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-8 py-5 border-b">
        <h1 className="text-xl font-bold">AI Cofounder</h1>

        <div className="space-x-4">
          <Link to="/login" className="text-gray-600 hover:text-black">
            Login
          </Link>

          <Link to="/register">Get Started</Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="text-center px-6 py-24 bg-gray-50">
        <h2 className="text-5xl font-bold mb-6">
          Turn Your Startup Idea Into a Real Business
        </h2>

        <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
          AI Cofounder analyzes your startup idea, validates the market,
          generates competitors, roadmap, and a full business report in minutes.
        </p>

        <Link
          to="/login"
          className="bg-black text-white px-6 py-3 rounded text-lg"
        >
          Start Free
        </Link>
      </section>

      {/* FEATURES */}
      <section className="px-8 py-20 grid md:grid-cols-3 gap-8">
        <div className="p-6 border rounded">
          <h3 className="font-bold text-lg mb-2">AI Validation</h3>
          <p className="text-gray-600">
            Instantly validate if your idea is worth building.
          </p>
        </div>

        <div className="p-6 border rounded">
          <h3 className="font-bold text-lg mb-2">Market Research</h3>
          <p className="text-gray-600">
            Get competitors, trends, and opportunities.
          </p>
        </div>

        <div className="p-6 border rounded">
          <h3 className="font-bold text-lg mb-2">Roadmap Generator</h3>
          <p className="text-gray-600">
            Step-by-step execution plan for your startup.
          </p>
        </div>
      </section>

      {/* PRICING */}
      <section className="px-8 py-20 bg-gray-50 text-center">
        <h2 className="text-3xl font-bold mb-10">Simple Pricing</h2>

        <div className="max-w-md mx-auto border rounded p-8 bg-white">
          <h3 className="text-xl font-bold mb-2">Starter Plan</h3>

          <p className="text-4xl font-bold mb-4">$9</p>

          <p className="text-gray-600 mb-6">
            10 AI analyses per month
          </p>

          <Link
            to="/login"
            className="bg-black text-white px-6 py-3 rounded block"
          >
            Get Started
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-20">
        <h2 className="text-3xl font-bold mb-4">
          Ready to build your startup?
        </h2>

        <p className="text-gray-600 mb-6">
          Stop guessing. Let AI guide your business.
        </p>

        <Link
          to="/login"
          className="bg-black text-white px-6 py-3 rounded"
        >
          Launch Now
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-10 border-t text-gray-500">
        © 2026 AI Cofounder. All rights reserved.
      </footer>
    </div>
  );
}