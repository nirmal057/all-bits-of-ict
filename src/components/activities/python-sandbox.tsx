
"use client"

import React, { useState, useEffect, useRef } from 'react';
import Editor, { OnMount } from '@monaco-editor/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Loader2 } from 'lucide-react';
import { useTheme } from 'next-themes';
import type { PyodideInterface } from 'pyodide';

interface PythonSandboxProps {
  initialCode: string;
  isPrintView: boolean;
}

export const PythonSandbox = ({ initialCode, isPrintView }: PythonSandboxProps) => {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRunning, setIsRunning] = useState(false);
  const pyodideRef = useRef<PyodideInterface | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const loadPyodide = async () => {
      try {
        const { loadPyodide } = await import('pyodide');
        const pyodideInstance = await loadPyodide({
          indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.1/full/',
        });
        
        // Custom print function to capture output
        pyodideInstance.globals.set('print', (...args: any[]) => {
            const newOutput = args.map(arg => String(arg)).join(' ');
            setOutput(prev => [...prev, newOutput]);
        });

        pyodideRef.current = pyodideInstance;
        setIsLoading(false);
      } catch (error) {
        console.error("Failed to load Pyodide:", error);
        setOutput(["Failed to load Python interpreter."]);
        setIsLoading(false);
      }
    };
    loadPyodide();
  }, []);

  const runCode = async () => {
    if (!pyodideRef.current || isRunning) return;
    setIsRunning(true);
    setOutput([]);
    try {
      await pyodideRef.current.loadPackagesFromImports(code);
      const result = await pyodideRef.current.runPythonAsync(code);
      if (result !== undefined) {
         setOutput(prev => [...prev, String(result)]);
      }
    } catch (err: any) {
        setOutput(prev => [...prev, err.message]);
    } finally {
        setIsRunning(false);
    }
  };
  
  const handleEditorMount: OnMount = (editor, monaco) => {
    // You can add custom editor configurations here
  };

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
        <Button onClick={runCode} disabled={isLoading || isRunning}>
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
            onMount={handleEditorMount}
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
          <pre className="p-4 rounded-md bg-muted text-sm min-h-[50px] overflow-x-auto">
            {output.length > 0 ? output.join('\n') : <span className="text-muted-foreground">Click "Run" to see the output.</span>}
          </pre>
        </div>
      </CardContent>
    </Card>
  );
};
