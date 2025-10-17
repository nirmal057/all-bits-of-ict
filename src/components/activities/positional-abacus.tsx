
"use client"

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '../ui/badge';

type Base = 2 | 8 | 10 | 16;
interface AbacusProps {
  base: Base;
  places: number;
}

const hexChars = "0123456789ABCDEF";

export const PositionalAbacus = ({ isPrintView, base, places }: { isPrintView: boolean } & AbacusProps) => {
  const initialValues = Array(places).fill(0);
  const [values, setValues] = useState<number[]>(initialValues);

  const handleBeadClick = (place: number) => {
    setValues(prev => {
      const newValues = [...prev];
      newValues[place] = (newValues[place] + 1) % base;
      return newValues;
    });
  };

  const resetAbacus = () => {
    setValues(initialValues);
  }

  const { totalValue, calculationString } = useMemo(() => {
    let total = 0;
    const calcParts: string[] = [];
    values.forEach((value, index) => {
      const placePower = places - 1 - index;
      const positionalValue = Math.pow(base, placePower);
      if (value > 0) {
        total += value * positionalValue;
        calcParts.push(`(${hexChars[value]} × ${base}<sup>${placePower}</sup>)`);
      }
    });
    return { totalValue: total, calculationString: calcParts.reverse().join(' + ') };
  }, [values, base, places]);

  const baseName = useMemo(() => {
    if (base === 2) return "Binary";
    if (base === 8) return "Octal";
    if (base === 16) return "Hexadecimal";
    return "Decimal";
  }, [base]);

  if (isPrintView) {
    return (
       <div className="p-4 border rounded-lg">
            <h4 className="font-semibold mb-2">Positional Abacus: {baseName} (Base {base})</h4>
            <p className="text-sm">This shows how positional values work in the {baseName} system. The value of a digit depends on its position.</p>
            <div className="mt-2 text-center text-sm">Example: (1 × {base}²) + (0 × {base}¹) + (1 × {base}⁰)</div>
        </div>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>Positional Abacus: {baseName} (Base {base})</CardTitle>
          <Button variant="ghost" size="icon" onClick={resetAbacus}>
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex justify-center items-end gap-1 md:gap-2 overflow-x-auto p-4 bg-muted/50 rounded-lg">
          {values.map((value, index) => {
            const placePower = places - 1 - index;
            const positionalValue = Math.pow(base, placePower);
            
            return (
              <div key={index} className="flex flex-col items-center gap-2">
                <div className="flex flex-col-reverse h-48 w-8 md:w-10 bg-background rounded-t-full rounded-b-md border border-b-4">
                  {Array.from({ length: value }).map((_, i) => (
                     <div key={i} className={cn("w-full h-3 rounded-full mb-1", base === 2 ? 'bg-blue-500' : base === 8 ? 'bg-green-500' : 'bg-purple-500')} />
                  ))}
                </div>
                <Button
                  variant="outline"
                  className="h-12 w-12 text-lg font-bold font-mono rounded-full"
                  onClick={() => handleBeadClick(index)}
                >
                  {hexChars[value]}
                </Button>
                <div className="text-xs text-muted-foreground font-mono">
                  {base}<sup>{placePower}</sup>
                </div>
                 <div className="text-xs font-semibold">
                  ({positionalValue})
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-4 text-center">
            <h3 className="text-lg font-semibold">Decimal Value</h3>
            <p 
                className="text-sm text-muted-foreground break-all"
                dangerouslySetInnerHTML={{ __html: calculationString || "0" }}
            />
            <p className="text-3xl font-bold font-mono mt-2">{totalValue}</p>
        </div>
      </CardContent>
    </Card>
  );
};
