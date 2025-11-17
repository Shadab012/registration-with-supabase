"use client";

import { useEffect, useState } from "react";
import { Home, Menu, LogOut, User } from "lucide-react";
import Link from "next/link";
import { createClient } from "@/src/lib/supabase/client";

export default function DashboardWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(true);
  const supabase = createClient();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const loadUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
    };
    loadUser();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/signin";
  };

  const avatarLetter = user?.email ? user.email[0].toUpperCase() : "?";

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-50 text-gray-900">
      {/* SIDEBAR – fixed 100vh */}
      <aside
        className={`${
          isOpen ? "w-64" : "w-20"
        } transition-all duration-300 bg-white shadow-md border-r border-gray-200 flex flex-col h-full`}
      >
        {/* TOP (Logo + Toggle) */}
        <div className="flex items-center justify-between p-4 border-b">
          {isOpen && (
            <Link href="/">
              <span className="font-semibold text-lg">StarterKit</span>
            </Link>
          )}

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 rounded-md hover:bg-gray-100"
          >
            <Menu size={20} />
          </button>
        </div>

        {/* NAV — scrollable internal area */}
        <nav className="flex-1 p-3 overflow-y-auto">
          <ul className="space-y-2 text-sm font-medium">
            <li>
              <Link
                href="/dashboard"
                className="flex items-center gap-3 p-2 rounded-md hover:bg-blue-50 hover:text-blue-600"
              >
                <Home size={18} />
                {isOpen && <span>Dashboard</span>}
              </Link>
            </li>
          </ul>
        </nav>

        {/* BOTTOM (Profile + Logout) – fixed at bottom */}
        <div className="p-4 border-t space-y-3">
          {/* Profile */}
          <Link
            href="/dashboard/profile"
            className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-100"
          >
            {user?.user_metadata?.avatar_url ? (
              <img
                src={user.user_metadata.avatar_url}
                alt="avatar"
                className="w-10 h-10 rounded-full object-cover"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold">
                {avatarLetter}
              </div>
            )}

            {isOpen && (
              <div className="flex flex-col">
                <span className="text-sm font-semibold flex items-center gap-1">
                  <User size={14} />
                  {user?.user_metadata?.name || "User"}
                </span>
                <span className="text-xs text-gray-500">{user?.email}</span>
              </div>
            )}
          </Link>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 p-2 w-full rounded-md hover:bg-red-50 hover:text-red-600 text-sm font-medium"
          >
            <LogOut size={18} />
            {isOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT – scrollable */}
      <main className="flex-1 overflow-y-auto p-6">{children}</main>
    </div>
  );
}
