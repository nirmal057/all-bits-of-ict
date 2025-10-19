
"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dock, DockIcon } from '@/components/ui/dock';
import { Palette, CaseSensitive, ZoomIn, ZoomOut, Settings, RefreshCcw, Minus, Plus } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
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
  
  const FONT_STEP = 2;
  const MIN_FONT_SIZE = 12;
  const MAX_FONT_SIZE = 24;

  const PAGE_WIDTH_STEP = 10;
  const MIN_PAGE_WIDTH = 50;
  const MAX_PAGE_WIDTH = 100;

  const increaseFontSize = () => setFontSize(Math.min(fontSize + FONT_STEP, MAX_FONT_SIZE));
  const decreaseFontSize = () => setFontSize(Math.max(fontSize - FONT_STEP, MIN_FONT_SIZE));

  const increasePageWidth = () => setPageWidth(Math.min(pageWidth + PAGE_WIDTH_STEP, MAX_PAGE_WIDTH));
  const decreasePageWidth = () => setPageWidth(Math.max(pageWidth - PAGE_WIDTH_STEP, MIN_PAGE_WIDTH));


  return (
    <TooltipProvider>
      <div className="fixed bottom-4 right-4 z-50">
        <AnimatePresence>
          {panelOpen && (
            <motion.div
                initial={{ opacity: 0, x: 50}}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50}}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="mb-4"
            >
              <Dock>
                 <Tooltip><TooltipTrigger asChild>
                    <DockIcon onClick={decreasePageWidth}><ZoomOut className="h-5 w-5" /></DockIcon>
                 </TooltipTrigger><TooltipContent><p>Zoom Out Page</p></TooltipContent></Tooltip>
                 
                 <Tooltip><TooltipTrigger asChild>
                    <DockIcon onClick={decreaseFontSize}><Minus className="h-5 w-5" /></DockIcon>
                 </TooltipTrigger><TooltipContent><p>Decrease Font Size</p></TooltipContent></Tooltip>

                 <Tooltip><TooltipTrigger asChild>
                    <DockIcon onClick={() => resetViewSettings()}><RefreshCcw className="h-5 w-5" /></DockIcon>
                 </TooltipTrigger><TooltipContent><p>Reset View</p></TooltipContent></Tooltip>
                 
                 <Tooltip><TooltipTrigger asChild>
                    <DockIcon onClick={increaseFontSize}><Plus className="h-5 w-5" /></DockIcon>
                 </TooltipTrigger><TooltipContent><p>Increase Font Size</p></TooltipContent></Tooltip>

                 <Tooltip><TooltipTrigger asChild>
                    <DockIcon onClick={increasePageWidth}><ZoomIn className="h-5 w-5" /></DockIcon>
                 </TooltipTrigger><TooltipContent><p>Zoom In Page</p></TooltipContent></Tooltip>
                 
                 <Tooltip><TooltipTrigger asChild>
                    <DockIcon>
                      <Label htmlFor="bg-color-picker" className="cursor-pointer"><Palette className="h-5 w-5" /></Label>
                      <Input id="bg-color-picker" type="color" value={backgroundColor} onChange={e => setBackgroundColor(e.target.value)} className="sr-only" />
                    </DockIcon>
                 </TooltipTrigger><TooltipContent><p>Background Color</p></TooltipContent></Tooltip>
                 
                 <Tooltip><TooltipTrigger asChild>
                    <DockIcon>
                      <Label htmlFor="text-color-picker" className="cursor-pointer"><CaseSensitive className="h-5 w-5" /></Label>
                      <Input id="text-color-picker" type="color" value={textColor} onChange={e => setTextColor(e.target.value)} className="sr-only" />
                    </DockIcon>
                 </TooltipTrigger><TooltipContent><p>Font Color</p></TooltipContent></Tooltip>

              </Dock>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-end">
            <Button onClick={handleToggle} size="icon" className="rounded-full shadow-lg">
              <Settings className="h-6 w-6" />
            </Button>
        </div>
      </div>
    </TooltipProvider>
  );
}
