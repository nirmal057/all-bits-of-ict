
"use client"

import React, { useState, useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Loader2, StepForward, RotateCcw, MonitorPlay, Zap, ListTree } from 'lucide-react';
import { useTheme } from 'next-themes';
import { usePython } from 'react-py';
import { cn } from '@/lib/utils';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';

interface PythonSandboxProps {
  initialCode: string;
  isPrintView: boolean;
}

const tracingCode = `
import sys
import json

_variable_history = []
_output_capture = []
_original_print = print

def _trace_variables(frame, event, arg):
    if event == 'line':
        local_vars = {
            'variables': {
                k: {
                    'value': str(v),
                    'type': type(v).__name__,
                }
                for k, v in frame.f_locals.items()
                if not k.startswith('_')
            },
            'line': frame.f_lineno,
            'output': "".join(_output_capture)
        }
        _variable_history.append(local_vars)
        _output_capture.clear()
    return _trace_variables

def _capture_print(*args, **kwargs):
    s = " ".join(map(str, args))
    _output_capture.append(s + "\\n")
    _original_print(*args, **kwargs)

sys.settrace(_trace_variables)
__builtins__.print = _capture_print
`;

const getHistoryCode = `
sys.settrace(None)
__builtins__.print = _original_print
print("###EXECUTION_HISTORY###")
print(json.dumps(_variable_history))
`;

const MemoryViewer = ({ variables }: { variables: Record<string, { value: string; type: string }> }) => {
    const hasVariables = Object.keys(variables).length > 0;
    return (
        <div className="h-full">
            <h4 className="font-semibold text-sm mb-2 flex items-center gap-2"><ListTree /> Memory Viewer</h4>
            <div className="border rounded-md min-h-[100px] bg-muted/50 p-2">
                {!hasVariables ? (
                    <p className="text-xs text-muted-foreground text-center py-4">Run or step through code to see variables.</p>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Variable</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Value</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {Object.entries(variables).map(([name, { value, type }]) => (
                                <TableRow key={name}>
                                    <TableCell className="font-mono text-xs font-medium">{name}</TableCell>
                                    <TableCell><Badge variant="secondary" className="text-xs">{type}</Badge></TableCell>
                                    <TableCell className="font-mono text-xs break-all">{value}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </div>
        </div>
    );
};


export const PythonSandbox = ({ initialCode, isPrintView }: PythonSandboxProps) => {
  const [code, setCode] = useState(initialCode);
  const [mode, setMode] = useState<'edit' | 'step'>('edit');
  const [history, setHistory] = useState<any[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [variables, setVariables] = useState({});
  const { theme } = useTheme();
  const [currentExecutionMode, setCurrentExecutionMode] = useState<'run' | 'step' | null>(null);

  const {
    runPython,
    stdout,
    stderr,
    isLoading,
    isRunning,
  } = usePython();

  const editorRef = useRef<any>(null);
  const monacoRef = useRef<any>(null);
  const decorations = useRef<any[]>([]);

  const handleEditorDidMount = (editor: any, monaco: any) => {
    editorRef.current = editor;
    monacoRef.current = monaco;
  };
  
  useEffect(() => {
    if (mode === 'step' && history.length > 0 && editorRef.current) {
        const currentLine = history[currentStep]?.line;
        if(currentLine) {
             decorations.current = editorRef.current.deltaDecorations(
                decorations.current,
                [
                    {
                        range: new monacoRef.current.Range(currentLine, 1, currentLine, 1),
                        options: {
                            isWholeLine: true,
                            className: 'bg-yellow-200 dark:bg-yellow-800/30',
                            glyphMarginClassName: 'bg-yellow-400'
                        },
                    },
                ]
            );
            editorRef.current.revealLineInCenter(currentLine);
            setVariables(history[currentStep].variables || {});
        }
    } else {
         if (editorRef.current) {
            decorations.current = editorRef.current.deltaDecorations(
                decorations.current,
                []
            );
        }
    }
  }, [currentStep, mode, history]);

  useEffect(() => {
      if (!isRunning && stdout.includes("###EXECUTION_HISTORY###")) {
          const historyJson = stdout.split("###EXECUTION_HISTORY###")[1];
          try {
              const parsedHistory = JSON.parse(historyJson);
              setHistory(parsedHistory);
              if (currentExecutionMode === 'step' && parsedHistory.length > 0) {
                  setMode('step');
                  setCurrentStep(0);
              }
          } catch (e) {
              console.error("Failed to parse execution history:", e);
          }
      }
  }, [stdout, isRunning, currentExecutionMode]);


  const executeCode = (executionMode: 'run' | 'step') => {
      resetState();
      setCurrentExecutionMode(executionMode);
      const fullCode = `${tracingCode}\n${code}\n${getHistoryCode}`;
      runPython(fullCode);
  };

  const resetState = () => {
    setMode('edit');
    setHistory([]);
    setCurrentStep(0);
    setVariables({});
    if (editorRef.current) {
        decorations.current = editorRef.current.deltaDecorations(decorations.current, []);
    }
  };

  const handleStep = (direction: 'forward' | 'backward') => {
    setCurrentStep(prev => {
        const nextStep = direction === 'forward' ? prev + 1 : prev - 1;
        if (nextStep >= 0 && nextStep < history.length) {
            return nextStep;
        }
        return prev;
    });
  }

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
            {mode === 'edit' ? (
                <>
                <Button onClick={() => executeCode('run')} disabled={isLoading || isRunning}>
                  {isLoading || isRunning ? <Loader2 className="animate-spin" /> : <Play />}
                  Run
                </Button>
                <Button onClick={() => executeCode('step')} disabled={isLoading || isRunning} variant="outline">
                   {isLoading || isRunning ? <Loader2 className="animate-spin" /> : <StepForward />}
                   Step-by-step
                </Button>
                </>
            ) : (
                <>
                <Button onClick={() => handleStep('backward')} disabled={currentStep <= 0} variant="outline">Back</Button>
                <Button onClick={() => handleStep('forward')} disabled={currentStep >= history.length - 1} variant="outline">Next</Button>
                 <Button onClick={resetState} variant="destructive" size="icon"><RotateCcw /></Button>
                </>
            )}
        </div>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h4 className="font-semibold text-sm mb-2 flex items-center gap-2"><Zap /> Code Editor</h4>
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
                readOnly: mode === 'step',
              }}
            />
          </div>
        </div>
        <MemoryViewer variables={variables} />
      </CardContent>
      <CardFooter className="flex-col items-start gap-2">
        <Separator />
        <div>
          <h4 className="font-semibold mb-2 text-sm">Output:</h4>
          <pre className="p-4 rounded-md bg-muted text-sm min-h-[50px] overflow-x-auto whitespace-pre-wrap">
            {isLoading || isRunning ? <span className="text-muted-foreground">Executing...</span> : 
             mode === 'step' && history[currentStep]?.output ? <span className="text-blue-500">{history[currentStep].output}</span> :
             stdout && !stdout.includes("###EXECUTION_HISTORY###") ? <span>{stdout}</span> :
             stderr ? <span className="text-destructive">{stderr}</span> : 
            <span className="text-muted-foreground">Click "Run" or "Step-by-step" to see the output.</span>}
          </pre>
        </div>
      </CardFooter>
    </Card>
  );
};
