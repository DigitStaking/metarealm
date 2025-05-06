
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Configure the QueryClient with error handling
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
      meta: {
        onError: (error: Error) => {
          // Prevent console errors for expected issues
          if (!(error.message.includes('ERR_BLOCKED_BY_CLIENT') || 
               error.message.includes('Unrecognized feature'))) {
            console.error('Query error:', error);
          }
        }
      }
    },
  },
});

const App = () => {
  // Global error handling for console errors
  useEffect(() => {
    const originalConsoleError = console.error;
    console.error = function(...args) {
      // Filter out known third-party errors
      if (typeof args[0] === 'string' && 
          (args[0].includes('ERR_BLOCKED_BY_CLIENT') || 
           args[0].includes('Unrecognized feature') ||
           args[0].includes('was preloaded using link preload'))) {
        return; // Suppress these errors
      }
      originalConsoleError.apply(console, args);
    };
    
    return () => {
      console.error = originalConsoleError; // Restore original on unmount
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
