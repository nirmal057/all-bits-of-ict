
"use client"

import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Loader2 } from 'lucide-react';
import { useTheme } from 'next-themes';
import { usePython } from 'react-py';

interface PythonSandboxProps {
  initialCode: string;
  isPrintView: boolean;
}

export const PythonSandbox = ({ initialCode, isPrintView }: PythonSandboxProps) => {
  const [code, setCode] = useState(initialCode);
  const { theme } = useTheme();

  const {
    runPython,
    stdout,
    stderr,
    isLoading,
    isRunning,
  } = usePython();

  if (isPrintView) {
    return (
      <div>
        <h4 className="font-semibold mb-2">Python Code Example</h4>
        <pre className="p-4 rounded-md bg-gray-100 text-sm overflow-x-auto">
          <code className="font-mono">{initialCode}</code>
        </pre>
      </div>
    );
  }

  return (
    <Card className="not-prose">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Python Sandbox</CardTitle>
        <Button onClick={() => runPython(code)} disabled={isLoading || isRunning}>
          {isLoading || isRunning ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Play className="mr-2 h-4 w-4" />
          )}
          Run
        </Button>
      </CardHeader>
      <CardContent>
        <div className="border rounded-md overflow-hidden">
          <Editor
            height="200px"
            language="python"
            theme={theme === 'dark' ? 'vs-dark' : 'light'}
            value={code}
            onChange={(value) => setCode(value || '')}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              fontFamily: "monospace",
              scrollBeyondLastLine: false,
            }}
          />
        </div>
        <div className="mt-4">
          <h4 className="font-semibold mb-2">Output:</h4>
          <pre className="p-4 rounded-md bg-muted text-sm min-h-[50px] overflow-x-auto whitespace-pre-wrap">
            {stdout && <span>{stdout}</span>}
            {stderr && <span className="text-destructive">{stderr}</span>}
            {!stdout && !stderr && <span className="text-muted-foreground">Click "Run" to see the output.</span>}
          </pre>
        </div>
      </CardContent>
    </Card>
  );
};
