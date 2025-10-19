
"use client"

import React, { useState, useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Loader2, RotateCcw, MonitorPlay } from 'lucide-react';
import { useTheme } from 'next-themes';
import { usePython } from 'react-py';
import { Separator } from '../ui/separator';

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

  const editorRef = useRef<any>(null);

  const handleEditorDidMount = (editor: any, monaco: any) => {
    editorRef.current = editor;
  };
  
  const executeCode = () => {
      runPython(code);
  };

  const resetCode = () => {
    setCode(initialCode);
  };

  if (isPrintView) {
    return (
      <div className="not-prose my-6">
        <h4 className="font-semibold mb-2">Python Code Example</h4>
        <pre className="p-4 rounded-md bg-gray-100 text-sm overflow-x-auto">
          <code className="font-mono">{initialCode}</code>
        </pre>
      </div>
    );
  }

  return (
    <Card className="not-prose my-6">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2"><MonitorPlay /> Python Sandbox</CardTitle>
        <div className="flex gap-2">
            <Button onClick={executeCode} disabled={isLoading || isRunning}>
              {isLoading || isRunning ? <Loader2 className="animate-spin" /> : <Play />}
              Run
            </Button>
            <Button onClick={resetCode} disabled={isLoading || isRunning} variant="outline">
                <RotateCcw />
                Reset
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div>
          <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">Code Editor</h4>
          <div className="border rounded-md overflow-hidden">
            <Editor
              height="300px"
              language="python"
              theme={theme === 'dark' ? 'vs-dark' : 'light'}
              value={code}
              onChange={(value) => setCode(value || '')}
              onMount={handleEditorDidMount}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                fontFamily: "monospace",
                scrollBeyondLastLine: false,
              }}
            />
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2">
        <Separator />
        <div>
          <h4 className="font-semibold mb-2 text-sm">Output:</h4>
          <pre className="p-4 rounded-md bg-muted text-sm min-h-[50px] overflow-x-auto whitespace-pre-wrap">
            {isLoading || isRunning ? <span className="text-muted-foreground">Executing...</span> : 
             stderr ? <span className="text-destructive">{stderr}</span> : 
             stdout ? <span>{stdout}</span> :
            <span className="text-muted-foreground">Click "Run" to see the output.</span>}
          </pre>
        </div>
      </CardFooter>
    </Card>
  );
};

    