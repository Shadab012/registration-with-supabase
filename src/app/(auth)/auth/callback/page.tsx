"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/src/lib/supabase/client";

export default function AuthCallback() {
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const check = async () => {
      // Wait until Supabase loads the session from cookies
      const { data } = await supabase.auth.getSession();

      if (data.session) {
        router.replace("/dashboard");
      }
    };

    check();
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <p>Signing you in, please wait...</p>
    </div>
  );
}
