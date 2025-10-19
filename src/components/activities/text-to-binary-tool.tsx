"use client"

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Type, Binary, Repeat, AlertCircle, Eye } from 'lucide-react';
import { Button } from '../ui/button';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Separator } from '../ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';

type Encoding = 'ascii' | 'utf-8';
type ConversionMode = 'text-to-binary' | 'binary-to-text';

const textToBinary = (text: string, encoding: Encoding): { result: string, steps: string[], error: string | null } => {
  let binaryString = '';
  let steps: string[] = [];
  try {
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const charCode = text.charCodeAt(i);
      let charBinary = '';
      let stepDescription = '';

      if (encoding === 'ascii') {
        if (charCode > 127) {
            return { result: '', steps: [], error: `Non-ASCII character "${char}" found. Please use UTF-8 for non-English characters or remove it.` };
        }
        charBinary = charCode.toString(2).padStart(8, '0');
        stepDescription = `The ASCII code for '${char}' is ${charCode}, which is <b>${charBinary}</b> in 8-bit binary.`;
      } else { // utf-8
        if (charCode < 128) {
          charBinary = charCode.toString(2).padStart(8, '0');
          stepDescription = `The UTF-8 code for '${char}' (1-byte) is ${charCode}, which is <b>${charBinary}</b>.`;
        } else if (charCode < 2048) {
          const byte1 = 192 | (charCode >> 6);
          const byte2 = 128 | (charCode & 63);
          charBinary = `${byte1.toString(2).padStart(8, '0')} ${byte2.toString(2).padStart(8, '0')}`;
          stepDescription = `The UTF-8 code for '${char}' (2-bytes) is ${charCode}, represented as <b>${charBinary}</b>.`;
        } else {
            const byte1 = 224 | (charCode >> 12);
            const byte2 = 128 | ((charCode >> 6) & 63);
            const byte3 = 128 | (charCode & 63);
            charBinary = `${byte1.toString(2).padStart(8, '0')} ${byte2.toString(2).padStart(8, '0')} ${byte3.toString(2).padStart(8, '0')}`;
            stepDescription = `The UTF-8 code for '${char}' (3-bytes) is ${charCode}, represented as <b>${charBinary}</b>.`;
        }
      }
      binaryString += charBinary + ' ';
      steps.push(stepDescription);
    }
    return { result: binaryString.trim(), steps, error: null };
  } catch (e) {
    return { result: '', steps: [], error: 'An unexpected error occurred during text-to-binary conversion.' };
  }
};


const binaryToText = (binary: string, encoding: Encoding): { result: string, steps: string[], error: string | null } => {
    const cleanedBinary = binary.replace(/\s/g, '');
    if (/[^01]/.test(cleanedBinary) || cleanedBinary.length % 8 !== 0) {
        return { result: '', steps: [], error: "Invalid binary string. It should contain only 0s and 1s, and its length must be a multiple of 8." };
    }

    const bytes = cleanedBinary.match(/.{1,8}/g) || [];
    let text = '';
    let steps: string[] = [];

    try {
        if (encoding === 'ascii') {
            for (const byte of bytes) {
                const charCode = parseInt(byte, 2);
                if (charCode > 127) {
                     return { result: '', steps: [], error: `Binary code "${byte}" represents a non-ASCII character. Try converting using UTF-8.` };
                }
                const char = String.fromCharCode(charCode);
                text += char;
                steps.push(`Binary <b>${byte}</b> is decimal ${charCode}, which corresponds to the character '<b>${char}</b>'.`);
            }
        } else { // utf-8
            let i = 0;
            while(i < bytes.length) {
                const byte1 = parseInt(bytes[i], 2);
                let charCode = 0;
                let char = '';
                let stepDescription = '';

                if (byte1 < 128) { // 1-byte character
                    charCode = byte1;
                    char = String.fromCharCode(charCode);
                    stepDescription = `Binary <b>${bytes[i]}</b> (1-byte char) is decimal ${charCode}, which is '<b>${char}</b>'.`;
                    i += 1;
                } else if ((byte1 & 224) === 192) { // 2-byte character
                    const byte2 = parseInt(bytes[i+1], 2);
                    charCode = ((byte1 & 31) << 6) | (byte2 & 63);
                    char = String.fromCharCode(charCode);
                    stepDescription = `Binary <b>${bytes[i]} ${bytes[i+1]}</b> (2-byte char) corresponds to '<b>${char}</b>'.`;
                    i += 2;
                } else if ((byte1 & 240) === 224) { // 3-byte character
                    const byte2 = parseInt(bytes[i+1], 2);
                    const byte3 = parseInt(bytes[i+2], 2);
                    charCode = ((byte1 & 15) << 12) | ((byte2 & 63) << 6) | (byte3 & 63);
                    char = String.fromCharCode(charCode);
                    stepDescription = `Binary <b>${bytes[i]} ${bytes[i+1]} ${bytes[i+2]}</b> (3-byte char) corresponds to '<b>${char}</b>'.`;
                    i += 3;
                } else { // 4-byte or invalid
                     return { result: '', steps: [], error: `Invalid UTF-8 starting byte: ${bytes[i]}`};
                }
                text += char;
                steps.push(stepDescription);
            }
        }
        return { result: text, steps, error: null };
    } catch (e) {
        return { result: '', steps: [], error: 'An unexpected error occurred during binary-to-text conversion.' };
    }
};

export const TextToBinaryTool = ({ isPrintView }: { isPrintView: boolean }) => {
  const [mode, setMode] = useState<ConversionMode>('text-to-binary');
  const [textInput, setTextInput] = useState('ICT');
  const [binaryInput, setBinaryInput] = useState('01001001 01000011 01010100');
  const [encoding, setEncoding] = useState<Encoding>('ascii');

  const { result, steps, error } = useMemo(() => {
    if (mode === 'text-to-binary') {
        if (!textInput) return { result: '', steps: [], error: null };
        return textToBinary(textInput, encoding);
    } else {
        if (!binaryInput) return { result: '', steps: [], error: null };
        return binaryToText(binaryInput, encoding);
    }
  }, [mode, textInput, binaryInput, encoding]);
  
  const switchMode = () => {
      setMode(prev => prev === 'text-to-binary' ? 'binary-to-text' : 'text-to-binary');
  }

  const inputLabel = mode === 'text-to-binary' ? 'Your Text' : 'Binary Input';
  const outputLabel = mode === 'text-to-binary' ? 'Binary Output' : 'Text Output';

  if (isPrintView) {
    return (
      <div className="not-prose my-6">
        <h4 className="font-semibold mb-2">Text to Binary Conversion</h4>
        <p className="text-sm">Example: The text "A" in ASCII is represented as the binary number <code>01000001</code>.</p>
      </div>
    );
  }

  return (
    <Card className="not-prose my-6">
      <CardHeader className="flex-col sm:flex-row items-start sm:items-center sm:justify-between">
        <CardTitle className="flex items-center gap-2 mb-2 sm:mb-0">Text ↔ Binary Converter</CardTitle>
        <div className="flex flex-wrap items-center gap-2">
            <Label htmlFor="encoding-select" className="text-sm font-medium">Encoding:</Label>
            <Select value={encoding} onValueChange={(v) => setEncoding(v as Encoding)}>
                <SelectTrigger id="encoding-select" className="w-[150px]">
                    <SelectValue placeholder="Select Encoding" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="ascii">ASCII</SelectItem>
                    <SelectItem value="utf-8">UTF-8</SelectItem>
                </SelectContent>
            </Select>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="border rounded-lg shadow-sm">
          <div className="p-4 space-y-2">
            <Label htmlFor="input-area" className="flex items-center gap-2 text-sm text-muted-foreground"><Type/> {inputLabel}</Label>
            {mode === 'text-to-binary' ? (
                <Textarea
                    id="input-area"
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    placeholder="Type text here..."
                    className="h-28 text-base font-mono resize-none"
                    rows={3}
                />
            ) : (
                <Textarea
                    id="input-area"
                    value={binaryInput}
                    onChange={(e) => setBinaryInput(e.target.value)}
                    placeholder="Enter binary code here (e.g., 01001000 01100101)"
                    className="h-28 text-base font-mono resize-none"
                    rows={3}
                />
            )}
          </div>
          <div className="relative border-t border-b">
              <Separator />
              <div className="absolute inset-0 flex items-center justify-center">
                  <Button variant="outline" size="icon" onClick={switchMode} className="rounded-full bg-background z-10">
                      <Repeat className="h-5 w-5" />
                      <span className="sr-only">Switch conversion direction</span>
                  </Button>
              </div>
          </div>
          <div className="p-4 space-y-2 bg-muted/50 rounded-b-lg">
             <Label htmlFor="output-area" className="flex items-center gap-2 text-sm text-muted-foreground"><Binary /> {outputLabel}</Label>
             <div className="p-4 rounded-md bg-background min-h-[112px] text-base font-mono break-words">
                {error ? <span className="text-destructive text-sm">{error}</span> 
                       : result || <span className="text-muted-foreground text-sm">Output will appear here...</span>}
            </div>
          </div>
        </div>
      </CardContent>

      {(error || (result && steps.length > 0)) && (
        <CardFooter className="p-0">
           <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-0">
                <div className="border-t">
                    <AccordionTrigger className="p-4 text-sm font-semibold"><Eye className="mr-2 h-4 w-4" />
                       {error ? "View Error Details" : "Show Step-by-step Explanation"}
                    </AccordionTrigger>
                </div>
                <AccordionContent className="p-4 pt-0">
                     {error ? (
                        <Alert variant="destructive" className="w-full">
                            <AlertCircle className="h-4 w-4" />
                            <AlertTitle>Invalid Input</AlertTitle>
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                     ) : (
                        <div className="text-sm space-y-2 p-4 border rounded-md bg-background mt-2">
                            {steps.map((step, index) => (
                                <div key={index} dangerouslySetInnerHTML={{ __html: step }} />
                            ))}
                        </div>
                     )}
                </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardFooter>
      )}
    </Card>
  );
};
