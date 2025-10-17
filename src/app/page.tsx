"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  FileText,
  Search,
  Printer,
  Settings,
  Tag,
  Maximize,
  Minimize,
  X,
  BookOpen,
} from "lucide-react";
import { notes as allNotes } from "@/lib/data";
import type { Note } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ThemeToggle } from "@/components/theme-toggle";
import { NoteView } from "@/components/note-view";
import { PrintPreview } from "@/components/print-preview";
import { Logo } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function ICTNotePage() {
  const [notes, setNotes] = useState<Note[]>(allNotes);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(notes[0]?.id || null);
  const [isPrintMode, setPrintMode] = useState(false);
  const [notesToPrint, setNotesToPrint] = useState<Set<string>>(new Set());
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const filteredNotes = useMemo(() => {
    if (!searchTerm) return notes;
    return notes.filter(
      (note) =>
        note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        note.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        note.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [notes, searchTerm]);

  const selectedNote = useMemo(() => {
    if (!selectedNoteId) return null;
    return notes.find((note) => note.id === selectedNoteId) || null;
  }, [notes, selectedNoteId]);

  const handlePrintSelect = (noteId: string, checked: boolean) => {
    setNotesToPrint((prev) => {
      const newSet = new Set(prev);
      if (checked) {
        newSet.add(noteId);
      } else {
        newSet.delete(noteId);
      }
      return newSet;
    });
  };

  const handleSelectAllForPrint = (checked: boolean) => {
    if (checked) {
      const allNoteIds = new Set(filteredNotes.map(note => note.id));
      setNotesToPrint(allNoteIds);
    } else {
      setNotesToPrint(new Set());
    }
  }

  const notesForPreview = useMemo(() => {
    return Array.from(notesToPrint).map(id => notes.find(n => n.id === id)).filter(Boolean) as Note[];
  }, [notesToPrint, notes]);

  const handlePrint = () => {
    window.print();
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);
  
  if (!isMounted) return null;

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background font-body">
        <Sidebar className="no-print">
          <SidebarHeader className="border-b border-sidebar-border">
            <div className="flex items-center gap-2 p-1">
              <Logo className="h-8 w-8 text-primary" />
              <h1 className="text-xl font-headline font-semibold">ICTNote</h1>
            </div>
          </SidebarHeader>
          <SidebarContent className="p-2">
            <div className="relative mb-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search notes..."
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <ScrollArea className="h-[calc(100vh-220px)]">
              <SidebarMenu>
                {filteredNotes.map((note) => (
                  <SidebarMenuItem key={note.id}>
                    <div className="flex items-center w-full">
                      {isPrintMode && (
                        <div className="pl-2 pr-2">
                           <Checkbox
                             id={`print-${note.id}`}
                             checked={notesToPrint.has(note.id)}
                             onCheckedChange={(checked) => handlePrintSelect(note.id, !!checked)}
                           />
                        </div>
                      )}
                      <SidebarMenuButton
                        onClick={() => {
                          setSelectedNoteId(note.id);
                          if(isPrintMode) setPrintMode(false);
                        }}
                        isActive={!isPrintMode && selectedNoteId === note.id}
                        className="w-full"
                      >
                        <FileText className="h-4 w-4" />
                        <span className="flex-grow text-left">{note.title}</span>
                      </SidebarMenuButton>
                    </div>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </ScrollArea>
          </SidebarContent>
          <SidebarFooter className="p-2 border-t border-sidebar-border mt-auto">
             {isPrintMode && (
                <div className="flex items-center space-x-2 p-2">
                  <Checkbox 
                    id="select-all" 
                    onCheckedChange={handleSelectAllForPrint}
                    checked={notesToPrint.size === filteredNotes.length && filteredNotes.length > 0}
                    />
                  <label
                    htmlFor="select-all"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Select all
                  </label>
                </div>
              )}
            <div className="flex items-center justify-between p-2">
              <Label htmlFor="print-mode" className="flex items-center gap-2 cursor-pointer">
                <Printer className="h-4 w-4" />
                <span>Print Mode</span>
              </Label>
              <Switch id="print-mode" checked={isPrintMode} onCheckedChange={setPrintMode} />
            </div>
            <div className="flex items-center justify-between p-2">
              <Label className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                <span>Settings</span>
              </Label>
              <ThemeToggle />
            </div>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset>
          <header className="flex items-center justify-between p-2 border-b no-print bg-background/80 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger />
            <div className="flex items-center gap-2">
              {isPrintMode && (
                <>
                <Button variant="outline" onClick={() => setPrintMode(false)} size="sm">
                  <X className="mr-2 h-4 w-4" />
                  Exit Print Mode
                </Button>
                <Button onClick={handlePrint} size="sm" disabled={notesForPreview.length === 0}>
                  <Printer className="mr-2 h-4 w-4" />
                  Print ({notesForPreview.length})
                </Button>
                </>
              )}
               <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={toggleFullscreen}>
                    {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{isFullscreen ? "Exit Fullscreen" : "Fullscreen"}</p>
                </TooltipContent>
              </Tooltip>
            </div>
          </header>

          <main className="flex-1 a4-page-container">
            {isPrintMode ? (
              <PrintPreview notes={notesForPreview} />
            ) : selectedNote ? (
              <NoteView note={selectedNote} />
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                <BookOpen className="h-16 w-16 mb-4" />
                <h2 className="text-2xl font-semibold font-headline">Welcome to ICTNote</h2>
                <p>Select a note from the sidebar to start reading.</p>
              </div>
            )}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
