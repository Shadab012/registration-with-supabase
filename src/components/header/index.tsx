"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { createClient } from "@/src/lib/supabase/client";

export default function Header() {
  const [user, setUser] = useState<any>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    const loadUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
    };
    loadUser();
  }, []);

  return (
    <header className="w-full bg-white border-b border-gray-200 shadow-sm px-4 md:px-6 py-3 flex items-center justify-between relative">
      {/* Logo */}
      <Link href="/" className="text-lg font-semibold text-gray-900">
        StarterKit
      </Link>

      {/* Desktop Buttons */}
      <div className="hidden md:flex items-center gap-3">
        {user ? (
          <Link
            href="/dashboard"
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
          >
            Dashboard
          </Link>
        ) : (
          <Link
            href="/signin"
            className="px-4 py-2 bg-gray-100 text-gray-900 rounded-md hover:bg-gray-200 transition"
          >
            Sign In
          </Link>
        )}
      </div>

      {/* Mobile Hamburger Button */}
      <button
        className="md:hidden p-2 rounded-md hover:bg-gray-100"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="absolute top-full right-4 left-4 bg-white shadow-md border border-gray-200 rounded-md mt-2 flex flex-col p-3 space-y-2 md:hidden z-50">
          {user ? (
            <Link
              href="/dashboard"
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition text-center"
              onClick={() => setMobileOpen(false)}
            >
              Dashboard
            </Link>
          ) : (
            <Link
              href="/signin"
              className="px-4 py-2 bg-gray-100 text-gray-900 rounded-md hover:bg-gray-200 transition text-center"
              onClick={() => setMobileOpen(false)}
            >
              Sign In
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
