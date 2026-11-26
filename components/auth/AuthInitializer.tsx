"use client";

import { useEffect } from "react";
import { useAuthStore, UserProfile } from "@/store/useAuthStore";
import { API_URL } from "@/lib/config";

interface AuthInitializerProps {
  initialUser?: UserProfile | null;
  children: React.ReactNode;
}

export default function AuthInitializer({
  initialUser,
  children,
}: AuthInitializerProps) {
  const setAuth = useAuthStore((state) => state.setAuth);

  useEffect(() => {
    if (initialUser) {
      setAuth(initialUser);
      return;
    }

    if (useAuthStore.getState().user) return;

    let cancelled = false;
    const fetchUser = async () => {
      try {
        const response = await fetch(`${API_URL}/api/auth/me`, {
          credentials: "include",
          cache: "no-store",
        });

        if (!cancelled && response.ok) {
          const data = await response.json();
          if (data.success && data.data) {
            setAuth(data.data);
          }
        }
      } catch {
        // Non-blocking background verification
      }
    };

    void fetchUser();
    return () => {
      cancelled = true;
    };
  }, [initialUser, setAuth]);

  return <>{children}</>;
}
