
"use client"

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Type, Binary } from 'lucide-react';

type Encoding = 'ascii' | 'utf-8';

const textToBinary = (text: string, encoding: Encoding): string => {
  let binaryString = '';
  try {
    if (encoding === 'ascii') {
      for (let i = 0; i < text.length; i++) {
        const charCode = text.charCodeAt(i);
        if (charCode > 127) {
            return "Error: Non-ASCII character found. Please use UTF-8 for non-English characters.";
        }
        binaryString += charCode.toString(2).padStart(8, '0') + ' ';
      }
    } else if (encoding === 'utf-8') {
      // This is a simplified UTF-8 simulation for demonstration
      // A full implementation is much more complex
      for (let i = 0; i < text.length; i++) {
        const charCode = text.charCodeAt(i);
        if (charCode < 128) {
          // 1-byte character (same as ASCII)
          binaryString += charCode.toString(2).padStart(8, '0') + ' ';
        } else if (charCode < 2048) {
          // 2-byte character
          const byte1 = 192 | (charCode >> 6);
          const byte2 = 128 | (charCode & 63);
          binaryString += byte1.toString(2).padStart(8, '0') + ' ';
          binaryString += byte2.toString(2).padStart(8, '0') + ' ';
        } else {
            // 3-byte character (e.g. for Sinhala)
            const byte1 = 224 | (charCode >> 12);
            const byte2 = 128 | ((charCode >> 6) & 63);
            const byte3 = 128 | (charCode & 63);
            binaryString += byte1.toString(2).padStart(8, '0') + ' ';
            binaryString += byte2.toString(2).padStart(8, '0') + ' ';
            binaryString += byte3.toString(2).padStart(8, '0') + ' ';
        }
      }
    }
  } catch (e) {
    return 'Error during conversion.';
  }
  return binaryString.trim();
};

export const TextToBinaryTool = ({ isPrintView }: { isPrintView: boolean }) => {
  const [text, setText] = useState('Hello');
  const [encoding, setEncoding] = useState<Encoding>('ascii');

  const binaryOutput = useMemo(() => textToBinary(text, encoding), [text, encoding]);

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
      <CardHeader>
        <CardTitle className="flex items-center gap-2">Text to Binary Converter</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
                <Label htmlFor="text-input" className="flex items-center gap-2"><Type/> Your Text</Label>
                 <Textarea
                    id="text-input"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Type here..."
                    rows={5}
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="encoding-select">Encoding Scheme</Label>
                <Select value={encoding} onValueChange={(v) => setEncoding(v as Encoding)}>
                    <SelectTrigger id="encoding-select">
                        <SelectValue placeholder="Select Encoding" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="ascii">ASCII (7-bit)</SelectItem>
                        <SelectItem value="utf-8">UTF-8 (Unicode)</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="binary-output" className="flex items-center gap-2"><Binary /> Binary Output</Label>
          <div 
            id="binary-output"
            className="p-4 rounded-md bg-muted text-sm min-h-[110px] overflow-x-auto whitespace-pre-wrap font-mono break-all"
            >
            {binaryOutput ? (
                binaryOutput.startsWith("Error:") ? <span className="text-destructive">{binaryOutput}</span> : <span>{binaryOutput}</span>
            ) : (
                <span className="text-muted-foreground">Binary representation will appear here...</span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

    