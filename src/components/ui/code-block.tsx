
"use client";

import React from "react";
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface CodeBlockProps {
  language: string;
  code: string;
  showLineNumbers?: boolean;
}

// Custom function to highlight blank variables (currently not used, but can be enabled)
function highlightBlankVariables(code: string): string {
  // For blanks like P, Q, R, S, T, U in Python code
  return code.replace(/\b([P-U])\b(?=\s|$|:|=)/g, '⚠️$1⚠️');
}

export function CodeBlock({ language, code, showLineNumbers }: CodeBlockProps) {
  return (
    <div className="my-4 rounded-lg border bg-background not-prose">
        <div className="flex justify-between items-center px-4 py-1.5 border-b bg-muted/50 rounded-t-lg">
            <span className="text-xs font-semibold uppercase">{language}</span>
        </div>
        <SyntaxHighlighter
            language={language === 'text' ? 'plaintext' : language}
            style={vscDarkPlus}
            showLineNumbers={showLineNumbers}
            customStyle={{
                margin: 0,
                borderRadius: '0 0 8px 8px',
                fontSize: '14px',
                backgroundColor: 'transparent'
            }}
            wrapLongLines={true}
        >
            {code}
        </SyntaxHighlighter>
    </div>
  );
}
