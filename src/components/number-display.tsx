
"use client";

import { useState } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Calculator } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

type Base = 2 | 8 | 10 | 16;

interface NumberDisplayProps {
  value: string;
  base: Base;
}

const convertNumber = (num: string, fromBase: Base, toBase: Base): string => {
  if (fromBase === toBase) return num;
  const decimalValue = parseInt(num, fromBase);
  if (isNaN(decimalValue)) return 'Invalid';
  return decimalValue.toString(toBase).toUpperCase();
};

export const NumberDisplay = ({ value, base }: NumberDisplayProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const getPositionalValue = (index: number) => {
    return Math.pow(base, value.length - 1 - index);
  };

  const conversions = {
    Binary: base !== 2 ? convertNumber(value, base, 2) : value,
    Octal: base !== 8 ? convertNumber(value, base, 8) : value,
    Decimal: base !== 10 ? convertNumber(value, base, 10) : value,
    Hex: base !== 16 ? convertNumber(value, base, 16) : value,
  };

  return (
    <TooltipProvider>
    <div className="inline-flex items-center gap-1 relative font-mono">
      <div 
        className="flex"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {value.split('').map((char, index) => (
          <div key={index} className="relative px-0.5">
            <div 
              className={cn(
                "absolute -top-5 left-1/2 -translate-x-1/2 text-xs text-muted-foreground transition-opacity duration-200",
                isHovered ? "opacity-100" : "opacity-0"
              )}
            >
              {getPositionalValue(index)}
            </div>
            <span className="font-semibold text-lg">{char}</span>
          </div>
        ))}
      </div>
      <sub className="text-xs ml-1">{base}</sub>
      <Popover>
        <Tooltip>
          <TooltipTrigger asChild>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6 ml-1">
                <Calculator className="h-4 w-4" />
              </Button>
            </PopoverTrigger>
          </TooltipTrigger>
          <TooltipContent>
            <p>Quick Convert</p>
          </TooltipContent>
        </Tooltip>
        <PopoverContent className="w-60">
          <div className="grid gap-2">
            <h4 className="font-medium text-center">Conversions</h4>
            <div className="grid grid-cols-[1fr_2fr] items-center gap-x-4 gap-y-1 text-sm">
                <span className="font-semibold text-muted-foreground">Binary</span>
                <span className="font-mono text-right p-1 bg-muted rounded">{conversions.Binary}</span>
                
                <span className="font-semibold text-muted-foreground">Octal</span>
                <span className="font-mono text-right p-1 bg-muted rounded">{conversions.Octal}</span>

                <span className="font-semibold text-muted-foreground">Decimal</span>
                <span className="font-mono text-right p-1 bg-muted rounded">{conversions.Decimal}</span>

                <span className="font-semibold text-muted-foreground">Hex</span>
                <span className="font-mono text-right p-1 bg-muted rounded">{conversions.Hex}</span>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
    </TooltipProvider>
  );
};
