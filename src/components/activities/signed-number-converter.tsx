
"use client"

import React, { useState, useMemo, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { AlertCircle, ArrowRight } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';

type BitLength = '4' | '8' | '16';

const toBinary = (num: number, bits: number): string => {
  // Handles the full range of numbers for the given bit length, including negatives for Two's Complement.
  let binaryString = (num >>> 0).toString(2);
  if (binaryString.length > bits) {
    return binaryString.slice(binaryString.length - bits);
  }
  return binaryString.padStart(bits, '0');
};

const getSignedRepresentations = (num: number, bits: number) => {
  const isNegative = num < 0;
  const absNum = Math.abs(num);

  const maxPositive = Math.pow(2, bits - 1) - 1;
  const minNegative = -Math.pow(2, bits - 1);

  if (num > maxPositive || num < minNegative) {
    return { error: `Number must be between ${minNegative} and ${maxPositive} for ${bits} bits.` };
  }
  
  const positiveBinary = toBinary(absNum, bits);

  // Sign-Magnitude
  let signMagnitude = positiveBinary;
  if (isNegative) {
    if (num < minNegative) { // -0 is not an issue, but values beyond range are
        signMagnitude = "Error";
    } else {
        signMagnitude = '1' + positiveBinary.slice(1);
    }
  }


  // One's Complement
  let onesComplement = positiveBinary;
  let onesComplementSteps: string[] = [];
  if (isNegative) {
    onesComplement = positiveBinary.split('').map(bit => (bit === '0' ? '1' : '0')).join('');
    onesComplementSteps = [
        `1. Start with the binary of the positive value: <b>${positiveBinary}</b>`,
        `2. Invert all the bits (0s become 1s, 1s become 0s) to get the One's Complement: <div class='font-mono text-center p-2 mt-1'><b>${onesComplement}</b></div>`
    ];
  } else {
     onesComplementSteps = [`Positive numbers have the same representation in all systems.`]
  }

  // Two's Complement
  let twosComplement = positiveBinary;
  let twosComplementSteps: string[] = [];
  if (isNegative) {
    const inverted = positiveBinary.split('').map(bit => (bit === '0' ? '1' : '0')).join('');
    const decimalInverted = parseInt(inverted, 2);
    twosComplement = toBinary(decimalInverted + 1, bits);
     twosComplementSteps = [
        `1. First, find the One's Complement by inverting the bits of the positive number: <b>${inverted}</b>`,
        `2. Then, add 1 to the One's Complement result to get the Two's Complement:`,
        `<div class='font-mono text-right p-2 mt-1'>
            <p>${inverted}</p>
            <p>+ <span class='pl-2'>${'0'.repeat(bits-1)}1</span></p>
            <hr class='my-1 border-foreground' />
            <p class='font-bold'>${twosComplement}</p>
         </div>
        `
    ];
  } else {
      twosComplementSteps = [`Positive numbers have the same representation in all systems.`]
  }
  
  if (num === minNegative) {
      signMagnitude = "Error";
      onesComplement = "Error";
      twosComplementSteps.push(`This is a special case for the most negative number in the range.`);
  }


  return { signMagnitude, onesComplement, twosComplement, onesComplementSteps, twosComplementSteps, error: null };
};

const BinaryString = ({ binaryString, isSignBit }: { binaryString: string, isSignBit?: boolean }) => (
    <div className={cn(
        "flex gap-1 font-mono text-lg p-2",
        binaryString.length > 8 && "text-sm gap-0.5"
    )}>
        {binaryString.split('').map((bit, index) => (
            <span
                key={index}
                className={cn(
                    "w-6 h-8 flex items-center justify-center rounded",
                    (isSignBit && index === 0) ? 'font-bold text-primary' : '',
                    binaryString.length > 8 && "w-4 text-xs"
                )}
            >
                {bit}
            </span>
        ))}
    </div>
);


const OneComplementDisplay = ({ num, bits }: { num: number, bits: number }) => {
  if (num >= 0) {
    const positiveBinary = toBinary(num, bits);
    return <BinaryDisplay title="One's Complement" binaryString={positiveBinary} />;
  }
  const positiveBinary = toBinary(Math.abs(num), bits);
  const onesComplement = positiveBinary.split('').map(bit => bit === '0' ? '1' : '0').join('');
  return (
    <div className="flex flex-col items-center w-full">
      <h4 className="text-sm font-medium text-muted-foreground mb-1">One's Complement</h4>
      <div className="flex flex-col items-center w-full bg-muted rounded-md p-2">
          <BinaryString binaryString={positiveBinary} />
          <p className="text-xs text-muted-foreground">Invert bits</p>
          <BinaryString binaryString={onesComplement} isSignBit />
      </div>
    </div>
  )
}

const TwoComplementDisplay = ({ num, bits }: { num: number, bits: number }) => {
  if (num >= 0) {
    const positiveBinary = toBinary(num, bits);
    return <BinaryDisplay title="Two's Complement" binaryString={positiveBinary} />;
  }
  const positiveBinary = toBinary(Math.abs(num), bits);
  const onesComplement = positiveBinary.split('').map(bit => bit === '0' ? '1' : '0').join('');
  const twosComplement = toBinary(parseInt(onesComplement, 2) + 1, bits);

  return (
    <div className="flex flex-col items-center w-full">
        <h4 className="text-sm font-medium text-muted-foreground mb-1">Two's Complement</h4>
        <div className="flex flex-col items-end w-full bg-muted rounded-md p-2">
            <BinaryString binaryString={onesComplement} />
            <div className="flex items-center w-full justify-end">
                <span className="text-lg font-mono mr-2">+</span>
                <span className={cn(
                    "font-mono text-lg p-2 w-6 h-8 flex items-center justify-center",
                    bits > 8 && "w-4 text-xs"
                )}>1</span>
            </div>
            <hr className="w-full border-t border-muted-foreground my-1" />
            <BinaryString binaryString={twosComplement} isSignBit />
        </div>
    </div>
  )
}


const BinaryDisplay = ({ title, binaryString }: { title: string, binaryString: string }) => {
    if (binaryString === "Error") {
        return <span className="text-destructive font-semibold text-base">Out of Range</span>
    }

  return (
    <div className="flex flex-col items-center w-full">
      <h4 className="text-sm font-medium text-muted-foreground">{title}</h4>
      <div className="flex flex-col items-center w-full bg-muted rounded-md p-2">
        <BinaryString binaryString={binaryString} isSignBit={true} />
      </div>
      <div className={cn(
          "flex justify-between w-full px-1 mt-1 text-xs text-muted-foreground",
          binaryString.length > 8 && "text-[10px]"
          )}>
        <div className="flex flex-col items-center">
          <ArrowRight className="h-3 w-3 -rotate-90" />
          <span>MSB (Sign)</span>
        </div>
        <div className="flex flex-col items-center">
          <ArrowRight className="h-3 w-3 -rotate-90" />
          <span>LSB</span>
        </div>
      </div>
    </div>
  );
};


const StepByStepView = ({title, steps}: {title: string, steps: string[]}) => {
    if (!steps || steps.length === 0) return null;
    return (
        <div className="mt-4">
            <h5 className="font-semibold text-sm mb-2">{title}:</h5>
            <div className="space-y-2 text-sm text-muted-foreground">
                {steps.map((step, index) => (
                    <div key={index} className="flex items-start gap-2">
                         <div className="w-4 h-4 mt-0.5 shrink-0 flex items-center justify-center font-bold text-xs rounded-full bg-primary/20 text-primary">{index > 10 ? '...' : index +1}</div>
                        <div dangerouslySetInnerHTML={{ __html: step }} />
                    </div>
                ))}
            </div>
        </div>
    )
}

export const SignedNumberConverter = ({ isPrintView }: { isPrintView: boolean }) => {
  const [inputValue, setInputValue] = useState('-5');
  const [bitLength, setBitLength] = useState<BitLength>('8');
  const inputRef = useRef<HTMLInputElement>(null);

  const { signMagnitude, onesComplement, twosComplement, onesComplementSteps, twosComplementSteps, error } = useMemo(() => {
    const num = parseInt(inputValue);
    if (isNaN(num) || inputValue.trim() === '' || inputValue === '-') {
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
        <h4 className="font-semibold mb-2">Signed Number Representation</h4>
        <p className="text-sm mb-2">Example for Decimal: <b>{num}</b> using <b>{bits} bits</b></p>
        <ul className="space-y-2 text-sm">
            <li><b>Sign-Magnitude:</b> <span className="font-mono">{reps.signMagnitude}</span></li>
            <li><b>One's Complement:</b> <span className="font-mono">{reps.onesComplement}</span></li>
            <li><b>Two's Complement:</b> <span className="font-mono">{reps.twosComplement}</span></li>
        </ul>
      </div>
    );
  }

  const num = parseInt(inputValue) || 0;
  const bits = parseInt(bitLength) || 8;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Signed Number Converter</CardTitle>
      </CardHeader>
      <CardContent>
         <div className="shadow-lg border rounded-lg mb-6">
          <div 
              className="relative flex items-center justify-center h-20 text-4xl text-center font-mono tracking-wider bg-background rounded-t-lg cursor-text"
              onClick={() => inputRef.current?.focus()}
            >
              <div className='absolute inset-0 w-full h-full'>
                <input
                    ref={inputRef}
                    value={inputValue}
                    type="number"
                    onChange={(e) => setInputValue(e.target.value)}
                    className="w-full h-full bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 p-4 text-transparent selection:text-transparent selection:bg-primary/30 caret-foreground text-center"
                />
              </div>
              <span className="truncate px-4">{inputValue || '0'}</span>
               <sub className="text-2xl text-muted-foreground font-mono self-end mb-3">10</sub>
          </div>
          <div className="flex justify-between items-center bg-background border-input border-t rounded-b-lg p-2">
              <Label htmlFor="bit-length-select" className="text-sm font-medium pl-2">Bit Length:</Label>
              <Select value={bitLength} onValueChange={(v) => setBitLength(v as BitLength)}>
                <SelectTrigger id="bit-length-select" className="w-[120px] focus:ring-0 focus:ring-offset-0"><SelectValue /></SelectTrigger>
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
              <CardHeader className="pb-2">
                <CardTitle className="text-base">ලකුණුවත් පරමොණය (Sign-Magnitude)</CardTitle>
              </CardHeader>
              <CardContent className="flex justify-center">
                {signMagnitude && <BinaryDisplay title="Sign-Magnitude" binaryString={signMagnitude} />}
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">එකෙහි අනුපූරකය (One's Complement)</CardTitle>
              </CardHeader>
              <CardContent>
                <OneComplementDisplay num={num} bits={bits} />
                {onesComplementSteps && <StepByStepView title="How it's calculated" steps={onesComplementSteps} />}
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">දෙකෙහි අනුපූරකය (Two's Complement)</CardTitle>
              </CardHeader>
              <CardContent>
                <TwoComplementDisplay num={num} bits={bits} />
                {twosComplementSteps && <StepByStepView title="How it's calculated" steps={twosComplementSteps} />}
              </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

    