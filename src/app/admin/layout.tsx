"use client";
import React, { useEffect } from "react";
import { useAuth } from "@/app/_hooks/useAuth";
import { useRouter } from "next/navigation";

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const { isLoading, session } = useAuth();

  useEffect(() => {
    if (isLoading) return;
    if (session === null) {
      router.replace("/login");
    }
  }, [isLoading, router, session]);

  if (!session) return null;
  return <>{children}</>;
};

export default AdminLayout;