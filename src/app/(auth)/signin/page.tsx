"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";
import InputField from "@/src/components/common/inputField";
import { createClient } from "@/src/lib/supabase/client";
import Link from "next/link";

export default function SignIn() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [valid, setValid] = useState({ email: false, password: false });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const supabase = createClient();
  const handleChange = (name: string, value: string, isValid: boolean) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setValid((prev) => ({ ...prev, [name]: isValid }));
  };

  const allValid = Object.values(valid).every(Boolean);

  const handleSubmit = async () => {
    if (!allValid) return setMessage("Please fill all fields correctly.");

    setLoading(true);
    setMessage("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password,
    });

    if (error) {
      setMessage(error.message);
    } else if (data.session) {
      // Redirect to dashboard after successful login
      router.push("/dashboard");
    }

    setLoading(false);
  };
  const handleGoogleSignup = async () => {
    setLoading(true);
    setMessage("");

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${location.origin}/auth/callback`,
      },
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
    }
  };
  return (
    <div className="max-w-sm mx-auto mt-10 bg-white p-6 rounded-xl shadow-md space-y-4">
      <div className="text-center">
        <Link
          href="/"
          className="text-blue-500 hover:text-blue-600 font-medium text-sm"
        >
          Go to Home
        </Link>
      </div>
      <h2 className="text-xl font-semibold text-center">Sign In</h2>

      <InputField
        label="Email"
        name="email"
        type="email"
        placeholder="you@example.com"
        required
        validate={(val) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) ? null : "Enter valid email"
        }
        onChange={handleChange}
      />

      <InputField
        label="Password"
        name="password"
        type="password"
        required
        validate={(val) =>
          val.length < 6 ? "Password must be at least 6 characters" : null
        }
        onChange={handleChange}
      />

      <button
        className="w-full"
        onClick={handleSubmit}
        disabled={loading || !allValid}
      >
        {loading ? "Signing in..." : "Sign In"}
      </button>
      <button
        className="w-full mt-2 bg-black text-white py-2 rounded-lg"
        onClick={handleGoogleSignup}
        disabled={loading}
      >
        {loading ? "Connecting..." : "Continue with Google"}
      </button>
      {message && (
        <p className="text-sm text-center text-gray-600">{message}</p>
      )}
    </div>
  );
}
