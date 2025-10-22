"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
}

export const CodeBlock = ({ code }: CodeBlockProps) => {
  return (
    <pre
      className={cn(
        "p-4 my-4 rounded-md text-sm text-foreground",
        "bg-muted/50 dark:bg-muted/20"
      )}
    >
      <code className="font-mono">{code}</code>
    </pre>
  );
};
