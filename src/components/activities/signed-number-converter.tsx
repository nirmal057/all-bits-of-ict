
"use client"

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { AlertCircle, ArrowDown } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

type BitLength = '4' | '8' | '16';

const toBinary = (num: number, bits: number): string => {
  return (num >>> 0).toString(2).padStart(bits, '0');
};

const getSignedRepresentations = (num: number, bits: number) => {
  if (num >= Math.pow(2, bits - 1) || num < -Math.pow(2, bits - 1)) {
    return { error: `Number must be between ${-Math.pow(2, bits - 1)} and ${Math.pow(2, bits - 1) - 1} for ${bits} bits.` };
  }

  const isNegative = num < 0;
  const absNum = Math.abs(num);
  const binaryMagnitude = toBinary(absNum, bits);

  // Sign-Magnitude
  let signMagnitude = binaryMagnitude;
  if (isNegative) {
    signMagnitude = '1' + binaryMagnitude.slice(1);
  }

  // One's Complement
  let onesComplement = binaryMagnitude;
  if (isNegative) {
    onesComplement = binaryMagnitude.split('').map(bit => (bit === '0' ? '1' : '0')).join('');
  }

  // Two's Complement
  let twosComplement = binaryMagnitude;
  if (isNegative) {
    const inverted = binaryMagnitude.split('').map(bit => (bit === '0' ? '1' : '0')).join('');
    const decimalInverted = parseInt(inverted, 2);
    twosComplement = toBinary(decimalInverted + 1, bits);
  }
  
  if (isNegative && absNum > (Math.pow(2, bits - 1) -1) ) {
      if (absNum === Math.pow(2, bits-1)) {
         // Special case for the most negative number, e.g. -128 for 8 bits
         signMagnitude = "Error";
         onesComplement = "Error";
         twosComplement = toBinary(num & (Math.pow(2, bits) - 1), bits);
      } else {
         return { error: `Number out of range for ${bits}-bit representation.`};
      }
  }


  return { signMagnitude, onesComplement, twosComplement, error: null };
};

const BinaryDisplay = ({ binaryString }: { binaryString: string }) => {
    if (binaryString === "Error") {
        return <span className="text-destructive font-mono text-lg">Out of Range</span>
    }

  return (
    <div className="flex flex-col items-center">
      <div className="flex gap-1 font-mono text-lg p-2 bg-muted rounded-md">
        {binaryString.split('').map((bit, index) => (
          <span
            key={index}
            className={`
              w-6 h-8 flex items-center justify-center rounded
              ${index === 0 ? 'font-bold text-primary' : ''}
              ${index === binaryString.length - 1 ? 'font-bold text-accent-foreground' : ''}
            `}
          >
            {bit}
          </span>
        ))}
      </div>
      <div className="flex justify-between w-full px-1 mt-1 text-xs text-muted-foreground">
        <div className="flex flex-col items-center">
          <ArrowDown className="h-3 w-3" />
          <span>MSB (Sign)</span>
        </div>
        <div className="flex flex-col items-center">
          <ArrowDown className="h-3 w-3" />
          <span>LSB</span>
        </div>
      </div>
    </div>
  );
};

export const SignedNumberConverter = ({ isPrintView }: { isPrintView: boolean }) => {
  const [inputValue, setInputValue] = useState('-5');
  const [bitLength, setBitLength] = useState<BitLength>('8');

  const { signMagnitude, onesComplement, twosComplement, error } = useMemo(() => {
    const num = parseInt(inputValue);
    if (isNaN(num)) {
      return { error: "Please enter a valid integer." };
    }
    return getSignedRepresentations(num, parseInt(bitLength));
  }, [inputValue, bitLength]);
  
  if (isPrintView) {
    const num = -5;
    const bits = 8;
    const reps = getSignedRepresentations(num, bits);
    return (
      <div>
        <h4 className="font-semibold mb-2">Activity: Signed Number Representation</h4>
        <p className="text-sm mb-2">Example for Decimal: <b>{num}</b> using <b>{bits} bits</b></p>
        <ul className="space-y-2 text-sm">
            <li><b>Sign-Magnitude:</b> <span className="font-mono">{reps.signMagnitude}</span></li>
            <li><b>One's Complement:</b> <span className="font-mono">{reps.onesComplement}</span></li>
            <li><b>Two's Complement:</b> <span className="font-mono">{reps.twosComplement}</span></li>
        </ul>
      </div>
    );
  }

  return (
    <div>
      <h4 className="font-semibold mb-4">Activity: Signed Number Converter</h4>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="space-y-2">
          <Label htmlFor="decimal-input">Decimal Number</Label>
          <Input
            id="decimal-input"
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="e.g., -25"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="bit-length-select">Bit Length</Label>
          <Select value={bitLength} onValueChange={(v) => setBitLength(v as BitLength)}>
            <SelectTrigger id="bit-length-select"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="4">4-bit</SelectItem>
              <SelectItem value="8">8-bit</SelectItem>
              <SelectItem value="16">16-bit</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {error ? (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">ලකුණුවත් පරමොණය (Sign-Magnitude)</CardTitle>
            </CardHeader>
            <CardContent>
              {signMagnitude && <BinaryDisplay binaryString={signMagnitude} />}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">එකෙහි අනුපූරකය (One's Complement)</CardTitle>
            </CardHeader>
            <CardContent>
              {onesComplement && <BinaryDisplay binaryString={onesComplement} />}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">දෙකෙහි අනුපූරකය (Two's Complement)</CardTitle>
            </CardHeader>
            <CardContent>
              {twosComplement && <BinaryDisplay binaryString={twosComplement} />}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
