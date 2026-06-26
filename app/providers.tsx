"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { ScrollProgressBar } from "@/components/layout/ScrollProgressBar";
import { SmoothScroll } from "@/components/layout/SmoothScroll";

type ProvidersProps = {
  children: ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <SmoothScroll>
        <ScrollProgressBar />
        {children}
      </SmoothScroll>
    </QueryClientProvider>
  );
}
