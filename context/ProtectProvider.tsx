"use client";

import { useRouter } from "next/navigation";
import { useUserContext } from "./ContextProvider";
import React, { useEffect } from "react";
import ErrorMessage from "@/components/ErrorMessage";
import { AppError } from "@/lib/error/AppError";

type propType = {
  children: React.ReactNode;
  allowRole: string[];
};
export default function ProtectRoute({ children, allowRole = [] }: propType) {
  const { role, authenticated,loading } = useUserContext();
  const router = useRouter();
  const FORBIDDEN = new AppError("สิทธิ์คุณไม่ถึง", "FORBIDDEN", 403);

  useEffect(() => {
    if (!loading && !authenticated) {
      router.replace("/login");
    }
  }, [authenticated, router,loading]);

  if(loading) return null
  if (!authenticated) {
    return null;
  }
  if (allowRole.length > 0 && !allowRole.includes(role)) {
    return (
      <div>
        <ErrorMessage
          error={FORBIDDEN}
          retry={() => router.push("/")}
        />
      </div>
    );
  }
  return children;
}
