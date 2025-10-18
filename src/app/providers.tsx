
"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ThemeProviderProps } from "next-themes/dist/types";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PythonProvider } from "react-py";

export function Providers({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider 
      attribute="class"
      defaultTheme="system"
      enableSystem
      {...props}
    >
      <PythonProvider packages={{
        micropip: ["pyodide-http", "sql.js"]
      }}>
        <TooltipProvider>
          {children}
        </TooltipProvider>
      </PythonProvider>
    </NextThemesProvider>
  );
}
