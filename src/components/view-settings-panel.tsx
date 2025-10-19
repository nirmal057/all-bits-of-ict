
"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dock, DockIcon } from '@/components/ui/dock';
import { Palette, CaseSensitive, ZoomIn, ZoomOut, Settings } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { useViewSettingsStore } from '@/hooks/use-view-settings-store';
import { Button } from './ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export function ViewSettingsPanel() {
  const [panelOpen, setPanelOpen] = useState(false);
  const {
    backgroundColor, setBackgroundColor,
    textColor, setTextColor,
    fontSize, setFontSize,
    pageWidth, setPageWidth,
    resetViewSettings
  } = useViewSettingsStore();

  const handleToggle = () => setPanelOpen(prev => !prev);

  return (
    <TooltipProvider>
      <div className="relative">
        <AnimatePresence>
          {panelOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.2 }}
              className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-80"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex justify-between items-center">
                    View Settings
                    <Button variant="ghost" size="sm" onClick={resetViewSettings}>Reset</Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="bg-color">Background Color</Label>
                    <Input id="bg-color" type="color" value={backgroundColor} onChange={e => setBackgroundColor(e.target.value)} className="w-16 h-8" />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="text-color">Text Color</Label>
                    <Input id="text-color" type="color" value={textColor} onChange={e => setTextColor(e.target.value)} className="w-16 h-8" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="font-size">Font Size: {fontSize}px</Label>
                    <Slider id="font-size" min={12} max={24} step={1} value={[fontSize]} onValueChange={val => setFontSize(val[0])} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="page-width">Page Width: {pageWidth}%</Label>
                    <Slider id="page-width" min={50} max={100} step={5} value={[pageWidth]} onValueChange={val => setPageWidth(val[0])} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        <Dock>
          <Tooltip>
            <TooltipTrigger asChild>
              <DockIcon onClick={handleToggle}>
                <Settings className="h-5 w-5" />
              </DockIcon>
            </TooltipTrigger>
            <TooltipContent>
              <p>Toggle View Settings</p>
            </TooltipContent>
          </Tooltip>
        </Dock>
      </div>
    </TooltipProvider>
  );
}

    