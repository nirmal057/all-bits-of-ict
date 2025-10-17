
"use client"

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { AlertCircle, ArrowRight } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';

type Base = '2' | '8' | '10' | '16';

const getBaseName = (base: Base) => {
  switch (base) {
    case '2': return 'Binary';
    case '8': return 'Octal';
    case '10': return 'Decimal';
    case '16': return 'Hexadecimal';
  }
}

const isValidNumberForBase = (num: string, base: Base): boolean => {
  if (!num) return true;
  const regex = {
    '2': /^[01\.]+$/,
    '8': /^[0-7\.]+$/,
    '10': /^[0-9\.]+$/,
    '16': /^[0-9a-fA-F\.]+$/,
  };
  return regex[base].test(num);
};

const toDecimal = (num: string, fromBase: Base): { value: number; steps: string[] } => {
  const [integerPart, fractionalPart] = num.split('.');
  let decimalValue = 0;
  const steps: string[] = [];
  const from = parseInt(fromBase);

  // Integer part
  const intSteps: string[] = [];
  let intValue = 0;
  for (let i = 0; i < integerPart.length; i++) {
    const digit = parseInt(integerPart[integerPart.length - 1 - i], from);
    const positionalValue = Math.pow(from, i);
    intValue += digit * positionalValue;
    intSteps.push(`(${digit} × ${from}<sup>${i}</sup>)`);
  }
  if(integerPart) {
    steps.push(`<b>Integer Part (${integerPart}):</b> ${intSteps.reverse().join(' + ')} = ${intValue}`);
  }
  decimalValue += intValue;

  // Fractional part
  if (fractionalPart) {
    const fracSteps: string[] = [];
    let fracValue = 0;
    for (let i = 0; i < fractionalPart.length; i++) {
      const digit = parseInt(fractionalPart[i], from);
      const positionalValue = Math.pow(from, -(i + 1));
      fracValue += digit * positionalValue;
      fracSteps.push(`(${digit} × ${from}<sup>-${i + 1}</sup>)`);
    }
    steps.push(`<b>Fractional Part (0.${fractionalPart}):</b> ${fracSteps.join(' + ')} = ${fracValue}`);
    decimalValue += fracValue;
  }
  
  if (fractionalPart) {
    steps.push(`<b>Total Decimal Value:</b> ${intValue} + ${fracValue} = ${decimalValue}`);
  } else {
    steps.push(`<b>Final Decimal Value:</b> ${decimalValue}`);
  }


  return { value: decimalValue, steps };
};

const fromDecimal = (num: number, toBase: Base): { value: string; steps: string[] } => {
  const to = parseInt(toBase);
  let integerPart = Math.floor(num);
  let fractionalPart = num - integerPart;
  const steps: string[] = [];

  // Integer part
  let integerResult = '';
  if (integerPart === 0) {
    integerResult = '0';
  } else {
    const intSteps: string[] = [];
    let tempInt = integerPart;
    while (tempInt > 0) {
      const remainder = tempInt % to;
      intSteps.push(`${tempInt} ÷ ${to} = ${Math.floor(tempInt / to)} remainder <b>${remainder.toString(to).toUpperCase()}</b>`);
      tempInt = Math.floor(tempInt / to);
      integerResult = remainder.toString(to).toUpperCase() + integerResult;
    }
    steps.push(`<b>Integer Part (${integerPart}):</b><br/>` + intSteps.join('<br/>') + `<br/>Reading remainders from bottom to top: ${integerResult}`);
  }

  // Fractional part
  let fractionalResult = '';
  if (fractionalPart > 0) {
    const fracSteps: string[] = [];
    let maxPrecision = 10; 
    while (fractionalPart > 0 && maxPrecision > 0) {
      const product = fractionalPart * to;
      const digit = Math.floor(product);
      fracSteps.push(`${fractionalPart.toFixed(4)} × ${to} = ${product.toFixed(4)} → Integer part is <b>${digit.toString(to).toUpperCase()}</b>`);
      fractionalResult += digit.toString(to).toUpperCase();
      fractionalPart = product - digit;
      maxPrecision--;
    }
    steps.push(`<b>Fractional Part (${(num-integerPart).toFixed(4)}):</b><br/>` + fracSteps.join('<br/>') + `<br/>Reading integer parts from top to bottom: ${fractionalResult}`);
  }

  const finalResult = fractionalPart > 0 ? `${integerResult}.${fractionalResult}` : integerResult;
  steps.push(`<b>Final Result:</b> ${finalResult}`);
  
  return { value: finalResult, steps };
};

const convertShortcut = (num: string, fromBase: Base, toBase: Base): {value: string; steps: string[]} => {
    const steps: string[] = [];
    
    // To Binary first
    const toBinary = (digit: string, base: number) => {
        const numBits = base === 8 ? 3 : 4;
        return parseInt(digit, base).toString(2).padStart(numBits, '0');
    }
    let binary = num.split('').map(digit => toBinary(digit, parseInt(fromBase))).join('');
    steps.push(`1. Convert each digit of ${num}<sub>${fromBase}</sub> to its binary equivalent:<br/>${num.split('').map(d => `${d} → ${toBinary(d, parseInt(fromBase))}`).join(', ')}<br/>Combined: <b>${binary}</b>`);

    // From Binary to Target
    const bitsPerDigit = toBase === '8' ? 3 : 4;
    const fromBinary = (binaryString: string) => {
        let result = '';
        for (let i = 0; i < binaryString.length; i += bitsPerDigit) {
            const chunk = binaryString.substring(i, i + bitsPerDigit);
            result += parseInt(chunk, 2).toString(parseInt(toBase)).toUpperCase();
        }
        return result;
    }

    // Pad binary string
    while(binary.length % bitsPerDigit !== 0) {
        binary = '0' + binary;
    }
    steps.push(`2. Group binary string into ${bitsPerDigit}-bit chunks (padding with leading zeros if necessary):<br/><b>${binary.match(new RegExp(`.{1,${bitsPerdigit}}`, 'g'))?.join(' | ')}</b>`);

    const result = fromBinary(binary);
     steps.push(`3. Convert each chunk back to a ${getBaseName(toBase)} digit:<br/>${binary.match(new RegExp(`.{1,${bitsPerDigit}}`, 'g'))?.map(chunk => `${chunk} → ${parseInt(chunk, 2).toString(parseInt(toBase)).toUpperCase()}`).join(', ')}<br/>Final Result: <b>${result}</b>`);

    return { value: result, steps };
}


export const NumberSystemConverter = ({ isPrintView }: { isPrintView: boolean }) => {
  const [inputValue, setInputValue] = useState('43');
  const [fromBase, setFromBase] = useState<Base>('10');
  const [toBase, setToBase] = useState<Base>('2');
  const [result, setResult] = useState<{ value: string; steps: string[] } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleConvert = () => {
    if (!isValidNumberForBase(inputValue, fromBase)) {
      setError(`Invalid number for ${getBaseName(fromBase)} base. Please use valid digits.`);
      setResult(null);
      return;
    }
    setError(null);

    let conversionResult;
    // Direct conversion
    if (fromBase === toBase) {
        conversionResult = { value: inputValue, steps: ["Input base is the same as the output base. No conversion needed."] };
    } else if (fromBase === '10') {
      conversionResult = fromDecimal(parseFloat(inputValue), toBase);
    } else if (toBase === '10') {
      conversionResult = { ...toDecimal(inputValue, fromBase), value: toDecimal(inputValue, fromBase).value.toString() };
    } else { // Convert via decimal (or shortcut for 2/8/16)
        const shortcutBases: Base[] = ['2', '8', '16'];
        if(shortcutBases.includes(fromBase) && shortcutBases.includes(toBase) && !inputValue.includes('.')) {
             conversionResult = convertShortcut(inputValue, fromBase, toBase);
        } else {
            const decimalConversion = toDecimal(inputValue, fromBase);
            const finalConversion = fromDecimal(decimalConversion.value, toBase);
            const combinedSteps = [
                `<b>Step 1: Convert from ${getBaseName(fromBase)} to Decimal</b>`,
                ...decimalConversion.steps,
                `---`,
                `<b>Step 2: Convert from Decimal to ${getBaseName(toBase)}</b>`,
                ...finalConversion.steps
            ];
            conversionResult = { value: finalConversion.value, steps: combinedSteps };
        }
    }
    setResult(conversionResult);
  };
  
  if (isPrintView) {
      return (
          <div>
              <h4 className="font-semibold mb-2">Number System Conversions</h4>
              <p className="text-sm text-muted-foreground mb-4">Example: Convert 43₁₀ to Binary.</p>
              <div className="text-sm space-y-2">
                <p>1. Divide 43 by 2 repeatedly and record the remainders:</p>
                <ul className="list-disc pl-5">
                    <li>43 ÷ 2 = 21 R 1</li>
                    <li>21 ÷ 2 = 10 R 1</li>
                    <li>10 ÷ 2 = 5 R 0</li>
                    <li>5 ÷ 2 = 2 R 1</li>
                    <li>2 ÷ 2 = 1 R 0</li>
                    <li>1 ÷ 2 = 0 R 1</li>
                </ul>
                <p>2. Read remainders from bottom to top: <b>101011</b>.</p>
                <p><b>Result: 43₁₀ = 101011₂</b></p>
              </div>
          </div>
      )
  }

  return (
    <div>
       <h4 className="font-semibold mb-4">Activity: Number System Converter</h4>
       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
        <div className="space-y-2">
          <label className="text-sm font-medium">From</label>
          <Select value={fromBase} onValueChange={(v) => setFromBase(v as Base)}>
            <SelectTrigger><SelectValue placeholder="From Base" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="2">Binary (Base 2)</SelectItem>
              <SelectItem value="8">Octal (Base 8)</SelectItem>
              <SelectItem value="10">Decimal (Base 10)</SelectItem>
              <SelectItem value="16">Hexadecimal (Base 16)</SelectItem>
            </SelectContent>
          </Select>
        </div>

         <div className="space-y-2">
          <label className="text-sm font-medium">To</label>
          <Select value={toBase} onValueChange={(v) => setToBase(v as Base)}>
            <SelectTrigger><SelectValue placeholder="To Base" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="2">Binary (Base 2)</SelectItem>
              <SelectItem value="8">Octal (Base 8)</SelectItem>
              <SelectItem value="10">Decimal (Base 10)</SelectItem>
              <SelectItem value="16">Hexadecimal (Base 16)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Number to Convert</label>
          <Input 
            value={inputValue} 
            onChange={(e) => setInputValue(e.target.value)} 
            placeholder="Enter number"
          />
        </div>
       </div>

       <div className="mt-4">
        <Button onClick={handleConvert}>Convert</Button>
       </div>
       
        {error && (
            <Alert variant="destructive" className="mt-4">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Invalid Input</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

       {result && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Result and Steps</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold font-mono text-center p-4 bg-muted rounded-md mb-6">
                {result.value} <span className="text-sm font-sans text-muted-foreground"> (Base {toBase})</span>
            </p>
            <div className="space-y-4">
              <h5 className="font-semibold">Step-by-step Explanation:</h5>
              <div className="prose prose-sm max-w-none p-4 border rounded-md bg-background">
                {result.steps.map((step, index) => (
                  <p key={index} dangerouslySetInnerHTML={{ __html: step }} />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
       )}
    </div>
  );
};
