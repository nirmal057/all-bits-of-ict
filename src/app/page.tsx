"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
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
  SidebarSeparator,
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
  ChevronDown,
  Book,
  FileClock,
  Clipboard,
  Wrench,
} from "lucide-react";
import { data, allNotes } from "@/lib/data";
import type { Note, Topic } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ThemeToggle } from "@/components/theme-toggle";
import { LazyNoteView } from "@/components/lazy-note-view";
import { PrintPreview } from "@/components/print-preview";
import { Logo } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

const NoteMenuItem = ({
  note,
  selectedNoteId,
  isPrintMode,
  onNoteSelect,
  onPrintSelect,
  notesToPrint,
}: {
  note: Note;
  selectedNoteId: string | null;
  isPrintMode: boolean;
  onNoteSelect: (id: string) => void;
  onPrintSelect: (id: string, checked: boolean) => void;
  notesToPrint: Set<string>;
}) => {
  return (
     <SidebarMenuItem>
      <div className="flex items-center w-full py-0.5">
        {isPrintMode && (
          <div className="pl-2 pr-2">
            <Checkbox
              id={`print-${note.id}`}
              checked={notesToPrint.has(note.id)}
              onCheckedChange={(checked) => onPrintSelect(note.id, !!checked)}
            />
          </div>
        )}
        <SidebarMenuButton
          onClick={() => onNoteSelect(note.id)}
          isActive={!isPrintMode && selectedNoteId === note.id}
          className="w-full"
        >
          <FileText className="h-4 w-4" />
          <span className="flex-grow text-left">{note.title}</span>
        </SidebarMenuButton>
      </div>
    </SidebarMenuItem>
  )
};

const SubTopicMenu = ({
  topic,
  selectedNoteId,
  isPrintMode,
  onNoteSelect,
  onPrintSelect,
  notesToPrint,
}: {
  topic: Topic;
  selectedNoteId: string | null;
  isPrintMode: boolean;
  onNoteSelect: (id: string) => void;
  onPrintSelect: (id: string, checked: boolean) => void;
  notesToPrint: Set<string>;
}) => {
  const [isOpen, setIsOpen] = useState(true);
  const hasNotes = topic.notes && topic.notes.length > 0;

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <button className="flex items-center w-full group">
            <SidebarMenuButton
              isActive={!isPrintMode && topic.notes?.some(n => n.id === selectedNoteId)}
              className="w-full"
              asChild={false}
              disabled={!hasNotes}
            >
              <BookOpen className="h-4 w-4" />
              <span className="flex-grow text-left">{topic.title}</span>
              {hasNotes && (
                <ChevronDown
                  className={cn("h-4 w-4 transform transition-transform duration-200", isOpen && "rotate-180")}
                />
              )}
            </SidebarMenuButton>
          </button>
        </CollapsibleTrigger>
      </SidebarMenuItem>
      {hasNotes && (
        <CollapsibleContent>
          <div className="pl-4 border-l border-sidebar-border ml-3.5">
            {topic.notes?.map((note) => (
              <NoteMenuItem 
                key={note.id}
                note={note}
                selectedNoteId={selectedNoteId}
                isPrintMode={isPrintMode}
                onNoteSelect={onNoteSelect}
                onPrintSelect={onPrintSelect}
                notesToPrint={notesToPrint}
              />
            ))}
          </div>
        </CollapsibleContent>
      )}
    </Collapsible>
  )
}


const TopicMenuItem = ({
  topic,
  selectedNoteId,
  isPrintMode,
  onNoteSelect,
  onPrintSelect,
  notesToPrint,
}: {
  topic: Topic;
  selectedNoteId: string | null;
  isPrintMode: boolean;
  onNoteSelect: (id: string) => void;
  onPrintSelect: (id: string, checked: boolean) => void;
  notesToPrint: Set<string>;
}) => {
  const hasContent = (topic.notes && topic.notes.length > 0) || (topic.subTopics && topic.subTopics.length > 0);
  const [isOpen, setIsOpen] = useState(true);

  const isNoteSelected = (notes: Note[] | undefined) => notes?.some(n => n.id === selectedNoteId);
  
  const isSubTopicNoteSelected = (subTopics: Topic[] | undefined): boolean => {
    if (!subTopics) return false;
    return subTopics.some(st => isNoteSelected(st.notes) || isSubTopicNoteSelected(st.subTopics));
  }

  const isActive = !isPrintMode && (isNoteSelected(topic.notes) || isSubTopicNoteSelected(topic.subTopics));

  if (!hasContent) {
    return (
      <SidebarMenuItem>
        <SidebarMenuButton disabled className="w-full">
          <Book className="h-4 w-4" />
          <span className="flex-grow text-left">{topic.title}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  }

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <button className="flex items-center w-full group">
            <SidebarMenuButton
              isActive={isActive}
              className="w-full"
              asChild={false}
            >
              <Book className="h-4 w-4" />
              <span className="flex-grow text-left">{topic.title}</span>
              <ChevronDown
                className={cn("h-4 w-4 transform transition-transform duration-200", isOpen && "rotate-180")}
              />
            </SidebarMenuButton>
          </button>
        </CollapsibleTrigger>
      </SidebarMenuItem>
      <CollapsibleContent>
        <div className="pl-4 border-l border-sidebar-border ml-3.5">
          {topic.notes?.map((note) => (
             <NoteMenuItem 
                key={note.id}
                note={note}
                selectedNoteId={selectedNoteId}
                isPrintMode={isPrintMode}
                onNoteSelect={onNoteSelect}
                onPrintSelect={onPrintSelect}
                notesToPrint={notesToPrint}
              />
          ))}
          {topic.subTopics?.map((subTopic) => (
            <SubTopicMenu
              key={subTopic.id}
              topic={subTopic}
              selectedNoteId={selectedNoteId}
              isPrintMode={isPrintMode}
              onNoteSelect={onNoteSelect}
              onPrintSelect={onPrintSelect}
              notesToPrint={notesToPrint}
            />
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};


const SectionMenuItem = ({
  title,
  icon: Icon,
  notes,
  selectedNoteId,
  isPrintMode,
  onNoteSelect,
  onPrintSelect,
  notesToPrint,
}: {
  title: string,
  icon: React.ElementType,
  notes: Note[],
  selectedNoteId: string | null;
  isPrintMode: boolean;
  onNoteSelect: (id: string) => void;
  onPrintSelect: (id: string, checked: boolean) => void;
  notesToPrint: Set<string>;
}) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <button className="flex items-center w-full group">
            <SidebarMenuButton
              isActive={!isPrintMode && notes.some(n => n.id === selectedNoteId)}
              className="w-full"
              asChild={false}
            >
              <Icon className="h-4 w-4" />
              <span className="flex-grow text-left">{title}</span>
              <ChevronDown
                className={cn("h-4 w-4 transform transition-transform duration-200", isOpen && "rotate-180")}
              />
            </SidebarMenuButton>
          </button>
        </CollapsibleTrigger>
      </SidebarMenuItem>
      <CollapsibleContent>
        <div className="pl-4 border-l border-sidebar-border ml-3.5">
          {notes?.map((note) => (
            <NoteMenuItem
              key={note.id}
              note={note}
              selectedNoteId={selectedNoteId}
              isPrintMode={isPrintMode}
              onNoteSelect={onNoteSelect}
              onPrintSelect={onPrintSelect}
              notesToPrint={notesToPrint}
            />
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}


export default function ICTNotePage() {
  const [notes, setNotes] = useState<Note[]>(allNotes);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(data.topics[0]?.subTopics?.[0]?.notes?.[0]?.id || data.topics[0]?.notes?.[0]?.id || null);
  const [isPrintMode, setPrintMode] = useState(false);
  const [notesToPrint, setNotesToPrint] = useState<Set<string>>(new Set());
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const observer = useRef<IntersectionObserver | null>(null);
  const isScrolling = useRef(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const filteredNotes = useMemo(() => {
    if (!searchTerm) return allNotes;
    return allNotes.filter(
      (note) =>
        note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (note.content && note.content.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (note.tags && note.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())))
    );
  }, [searchTerm]);
  
  const handleNoteSelect = (id: string) => {
    isScrolling.current = true;
    setSelectedNoteId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      isScrolling.current = false;
    }, 1000); // Prevent observer from firing while scrolling
    if(isPrintMode) setPrintMode(false);
  }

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

  useEffect(() => {
    observer.current = new IntersectionObserver((entries) => {
        if (isScrolling.current) return;
        const visibleEntry = entries.find(entry => entry.isIntersecting);
        if (visibleEntry) {
            setSelectedNoteId(visibleEntry.target.id);
        }
    }, { threshold: 0.5 });

    const noteElements = document.querySelectorAll('.note-page-container');
    noteElements.forEach(el => observer.current?.observe(el));

    return () => {
        noteElements.forEach(el => observer.current?.unobserve(el));
    };
  }, [filteredNotes, isMounted]);
  
  if (!isMounted) return null;

  const renderSearchResults = () => (
     <SidebarMenu>
      {filteredNotes.map((note) => (
        <NoteMenuItem 
          key={note.id}
          note={note}
          selectedNoteId={selectedNoteId}
          isPrintMode={isPrintMode}
          onNoteSelect={handleNoteSelect}
          onPrintSelect={handlePrintSelect}
          notesToPrint={notesToPrint}
        />
      ))}
    </SidebarMenu>
  )

  const renderStructuredMenu = () => (
    <SidebarMenu>
      {data.topics.map((topic) => (
        <TopicMenuItem 
          key={topic.id}
          topic={topic}
          selectedNoteId={selectedNoteId}
          isPrintMode={isPrintMode}
          onNoteSelect={handleNoteSelect}
          onPrintSelect={handlePrintSelect}
          notesToPrint={notesToPrint}
        />
      ))}
      <SidebarSeparator />
       <SectionMenuItem
        title="Past Papers"
        icon={FileClock}
        notes={data.pastPapers}
        selectedNoteId={selectedNoteId}
        isPrintMode={isPrintMode}
        onNoteSelect={handleNoteSelect}
        onPrintSelect={handlePrintSelect}
        notesToPrint={notesToPrint}
      />
      <SectionMenuItem
        title="Model Papers"
        icon={Clipboard}
        notes={data.modelPapers}
        selectedNoteId={selectedNoteId}
        isPrintMode={isPrintMode}
        onNoteSelect={handleNoteSelect}
        onPrintSelect={handlePrintSelect}
        notesToPrint={notesToPrint}
      />
      <SectionMenuItem
        title="Tools"
        icon={Wrench}
        notes={data.tools}
        selectedNoteId={selectedNoteId}
        isPrintMode={isPrintMode}
        onNoteSelect={handleNoteSelect}
        onPrintSelect={handlePrintSelect}
        notesToPrint={notesToPrint}
      />
    </SidebarMenu>
  );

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
              {searchTerm ? renderSearchResults() : renderStructuredMenu()}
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
            ) : filteredNotes.length > 0 ? (
               <div>
                  {filteredNotes.map(note => (
                    <div id={note.id} key={note.id} className="note-page-container">
                       <LazyNoteView note={note} />
                    </div>
                  ))}
               </div>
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
