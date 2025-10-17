
"use client";

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Palette } from 'lucide-react';

export const ColorPickerTool = ({ isPrintView }: { isPrintView: boolean }) => {
  const [color, setColor] = useState('#ff0000');

  const getTextColor = (hexcolor: string) => {
    hexcolor = hexcolor.replace("#", "");
    const r = parseInt(hexcolor.substring(0, 2), 16);
    const g = parseInt(hexcolor.substring(2, 4), 16);
    const b = parseInt(hexcolor.substring(4, 6), 16);
    const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
    return (yiq >= 128) ? 'black' : 'white';
  };

  if (isPrintView) {
    return (
      <div>
        <h4 className="font-semibold mb-2">Did you know? Hexadecimal Color Codes</h4>
        <p className="text-sm">Web colors are often represented using 6-digit hexadecimal codes. For example, `#FF0000` represents pure red. The first two digits represent Red, the next two Green, and the last two Blue (RGB).</p>
      </div>
    );
  }

  return (
    <div className="my-4">
      <Card 
        className="w-full transition-colors duration-300" 
        style={{ 
          backgroundColor: color, 
          color: getTextColor(color) 
        }}
      >
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className='flex-shrink-0'>
                <Palette className="h-8 w-8" />
            </div>
            <div className="flex-grow">
              <h4 className="font-bold">Did you know?</h4>
              <p className="text-sm">
                ඔබ වෙබ් අඩවියක දකින වර්ණයක් (<span className="font-mono">{color.toUpperCase()}</span>) යනු ෂඩ් දශම කේතයකි. එය පරිගණකය තුළ රතු, කොළ, සහ නිල් වර්ණ වල තීව්‍රතාව නිරූපණය කරන ද්විමය සංඛ්‍යා සමූහයක් නියෝජනය කරයි.
              </p>
            </div>
            <div className="flex-shrink-0 flex items-center gap-2 bg-background/30 p-2 rounded-md">
              <Label htmlFor="color-picker" className="font-semibold text-sm" style={{ color: getTextColor(color) }}>Change Color:</Label>
              <Input
                id="color-picker"
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-16 h-10 p-1"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
