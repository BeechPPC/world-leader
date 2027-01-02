"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

// Subscribes to coup inserts and triggers a server refresh when anything
// happens. That re-runs the page's data fetch and re-renders with fresh
// numbers: Supreme Leader, cabinet order, ticker text, etc.
//
// Mount once per page. Safe on the public landing (no session needed) and
// the signed-in board. Unsubscribes on unmount.

export function LiveRefresher() {
  const router = useRouter();

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    const channel = supabase
      .channel("wlb-coups")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "coups" },
        () => {
          router.refresh();
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [router]);

  return null;
}
