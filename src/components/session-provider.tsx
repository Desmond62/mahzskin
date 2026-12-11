"use client";

import { useEffect } from "react";
import { SessionManager } from "@/lib/supabase/session-manager";

export function SessionProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Initialize session monitoring
    SessionManager.initialize();

    // Cleanup on unmount
    return () => {
      SessionManager.cleanup();
    };
  }, []);

  return <>{children}</>;
}
