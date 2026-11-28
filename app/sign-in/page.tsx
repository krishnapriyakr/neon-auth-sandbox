"use client";

import { AuthView } from "@neondatabase/auth-ui";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { authClient } from "@/lib/auth";

export default function SignInPage() {
  const router = useRouter();

  useEffect(() => {
    // Check if the user is logged in and redirect
    authClient.getSession().then((result) => {
      if (result.data?.session) {
        router.push("/");
      }
    });
  }, [router]);

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#f7f8fc] p-4">
      <AuthView pathname="sign-in" />
    </div>
  );
}