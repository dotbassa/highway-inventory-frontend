import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { persistQueryClient } from "@tanstack/query-persist-client-core";
import { createSyncStoragePersister } from "@tanstack/query-sync-storage-persister";
import React from "react";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,        // 1 min "fresco"
      gcTime: 10 * 60_000,      // 10 min en memoria
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const persister = createSyncStoragePersister({ storage: window.localStorage });

export function QueryProvider({ children }: { children: React.ReactNode }) {
  React.useEffect(() => {
    const unsub = persistQueryClient({
      queryClient,
      persister,
      maxAge: 30 * 60_000,
    })
    // persistQueryClient returns [unsubscribe, restorePromise]
    return () => {
      try { if (Array.isArray(unsub) && typeof unsub[0] === 'function') unsub[0]() }
      catch (e) { /* noop */ }
    }
  }, [])

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}
