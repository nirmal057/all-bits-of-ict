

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
  Link,
  ToyBrick,
} from "lucide-react";
import { data, allContent, allNotes, allPapers } from "@/lib/data";
import type { Note, Topic, Paper } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ThemeToggle } from "@/components/theme-toggle";
import { LazyNoteView } from "@/components/lazy-note-view";
import { PrintPreview } from "@/components/print-preview";
import { PaperView } from "@/components/paper-view";
import { Logo } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

// Helper to check if an item is a Paper
function isPaper(item: Note | Paper): item is Paper {
  return 'year' in item && 'content' in item && 'subject' in item;
}

const ContentMenuItem = ({
  item,
  selectedItemId,
  isPrintMode,
  onItemSelect,
  onPrintSelect,
  itemsToPrint,
}: {
  item: Note | Paper;
  selectedItemId: string | null;
  isPrintMode: boolean;
  onItemSelect: (id: string, type: 'note' | 'paper' | 'question') => void;
  onPrintSelect: (id: string, checked: boolean) => void;
  itemsToPrint: Set<string>;
}) => {
  const icon = isPaper(item) ? FileClock : FileText;
  return (
     <SidebarMenuItem>
      <div className="flex items-center w-full py-0.5">
        {isPrintMode && !isPaper(item) && (
          <div className="pl-2 pr-2">
            <Checkbox
              id={`print-${item.id}`}
              checked={itemsToPrint.has(item.id)}
              onCheckedChange={(checked) => onPrintSelect(item.id, !!checked)}
            />
          </div>
        )}
        <SidebarMenuButton
          onClick={() => onItemSelect(item.id, isPaper(item) ? 'paper' : 'note')}
          isActive={!isPrintMode && selectedItemId === item.id}
          className="w-full"
        >
          {React.createElement(icon, { className: "h-4 w-4" })}
          <span className="flex-grow text-left">{item.title}</span>
        </SidebarMenuButton>
      </div>
    </SidebarMenuItem>
  )
};

const SubTopicMenu = ({
  topic,
  selectedItemId,
  isPrintMode,
  onItemSelect,
  onPrintSelect,
  itemsToPrint,
}: {
  topic: Topic;
  selectedItemId: string | null;
  isPrintMode: boolean;
  onItemSelect: (id: string, type: 'note' | 'paper' | 'question') => void;
  onPrintSelect: (id: string, checked: boolean) => void;
  itemsToPrint: Set<string>;
}) => {
  const [isOpen, setIsOpen] = useState(true);
  const hasNotes = topic.notes && topic.notes.length > 0;

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton
            isActive={!isPrintMode && topic.notes?.some(n => n.id === selectedItemId)}
            className="w-full"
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
        </CollapsibleTrigger>
      </SidebarMenuItem>
      {hasNotes && (
        <CollapsibleContent>
          <div className="pl-4 border-l border-sidebar-border ml-3.5">
            {topic.notes?.map((note) => (
              <ContentMenuItem 
                key={note.id}
                item={note}
                selectedItemId={selectedItemId}
                isPrintMode={isPrintMode}
                onItemSelect={onItemSelect}
                onPrintSelect={onPrintSelect}
                itemsToPrint={itemsToPrint}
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
  selectedItemId,
  isPrintMode,
  onItemSelect,
  onPrintSelect,
  itemsToPrint,
}: {
  topic: Topic;
  selectedItemId: string | null;
  isPrintMode: boolean;
  onItemSelect: (id: string, type: 'note' | 'paper' | 'question') => void;
  onPrintSelect: (id: string, checked: boolean) => void;
  itemsToPrint: Set<string>;
}) => {
  const hasContent = (topic.notes && topic.notes.length > 0) || (topic.subTopics && topic.subTopics.length > 0);
  const [isOpen, setIsOpen] = useState(true);

  const isNoteSelected = (notes: Note[] | undefined) => notes?.some(n => n.id === selectedItemId);
  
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
           <SidebarMenuButton
              isActive={isActive}
              className="w-full"
            >
              <Book className="h-4 w-4" />
              <span className="flex-grow text-left">{topic.title}</span>
              <ChevronDown
                className={cn("h-4 w-4 transform transition-transform duration-200", isOpen && "rotate-180")}
              />
            </SidebarMenuButton>
        </CollapsibleTrigger>
      </SidebarMenuItem>
      <CollapsibleContent>
        <div className="pl-4 border-l border-sidebar-border ml-3.5">
          {topic.notes?.map((note) => (
             <ContentMenuItem 
                key={note.id}
                item={note}
                selectedItemId={selectedItemId}
                isPrintMode={isPrintMode}
                onItemSelect={onItemSelect}
                onPrintSelect={onPrintSelect}
                itemsToPrint={itemsToPrint}
              />
          ))}
          {topic.subTopics?.map((subTopic) => (
            <SubTopicMenu
              key={subTopic.id}
              topic={subTopic}
              selectedItemId={selectedItemId}
              isPrintMode={isPrintMode}
              onItemSelect={onItemSelect}
              onPrintSelect={onPrintSelect}
              itemsToPrint={itemsToPrint}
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
  items,
  selectedItemId,
  isPrintMode,
  onItemSelect,
  onPrintSelect,
  itemsToPrint,
}: {
  title: string,
  icon: React.ElementType,
  items: (Note | Paper)[],
  selectedItemId: string | null;
  isPrintMode: boolean;
  onItemSelect: (id: string, type: 'note' | 'paper' | 'question') => void;
  onPrintSelect: (id:string, checked: boolean) => void;
  itemsToPrint: Set<string>;
}) => {
  const [isOpen, setIsOpen] = useState(title !== 'Tools');

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton
            isActive={!isPrintMode && items.some(n => n.id === selectedItemId)}
            className="w-full"
          >
            <Icon className="h-4 w-4" />
            <span className="flex-grow text-left">{title}</span>
            <ChevronDown
              className={cn("h-4 w-4 transform transition-transform duration-200", isOpen && "rotate-180")}
            />
          </SidebarMenuButton>
        </CollapsibleTrigger>
      </SidebarMenuItem>
      <CollapsibleContent>
        <div className="pl-4 border-l border-sidebar-border ml-3.5">
          {items?.map((item) => (
            <ContentMenuItem
              key={item.id}
              item={item}
              selectedItemId={selectedItemId}
              isPrintMode={isPrintMode}
              onItemSelect={onItemSelect}
              onPrintSelect={onPrintSelect}
              itemsToPrint={itemsToPrint}
            />
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}


export default function ICTNotePage() {
  const [content, setContent] = useState<(Note | Paper)[]>(allContent);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedItemId, setSelectedItemId] = useState<string | null>(data.topics[0]?.subTopics?.[0]?.notes?.[0]?.id || data.topics[0]?.notes?.[0]?.id || null);
  const [isPrintMode, setPrintMode] = useState(false);
  const [itemsToPrint, setItemsToPrint] = useState<Set<string>>(new Set());
  const [printSettings, setPrintSettings] = useState({ includeQuestions: true, includeActivities: true });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const observer = useRef<IntersectionObserver | null>(null);
  const isScrolling = useRef(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const { filteredContent, notes, papers } = useMemo(() => {
    const allItems = searchTerm
      ? allContent.filter(item =>
          item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (!isPaper(item) && item.content && item.content.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (!isPaper(item) && item.tags && item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())))
        )
      : allContent;

    const notes = allItems.filter(item => !isPaper(item)) as Note[];
    const papers = allItems.filter(item => isPaper(item)) as Paper[];
    return { filteredContent: allItems, notes, papers };
  }, [searchTerm]);

  const currentSelectedItem = useMemo(() => {
    if (!selectedItemId) return null;
    return allContent.find(item => item.id === selectedItemId);
  }, [selectedItemId]);

  const handleItemSelect = (id: string, type: 'note' | 'paper' | 'question') => {
    isScrolling.current = true;
    
    let elementId = id;
    if (type === 'question') {
      // Find the paper this question belongs to
      const paper = allPapers.find(p => 
        (p.content.hasOwnProperty('questions') ? (p.content as any).questions : [...(p.content as any).partA.questions, ...(p.content as any).partB.questions])
        .some((q: any) => q.id === id)
      );
      if (paper) {
        elementId = paper.id;
      }
    }
    
    setSelectedItemId(elementId);
    if(isPrintMode) setPrintMode(false);
    
    // DOM update might take a cycle, so scroll after a timeout
    setTimeout(() => {
        const targetElement = document.getElementById(type === 'question' ? id : elementId);
        targetElement?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        setTimeout(() => {
          isScrolling.current = false;
        }, 1000); // Prevent observer from firing while scrolling
    }, 100);
  }

  const handlePrintSelect = (noteId: string, checked: boolean) => {
    setItemsToPrint((prev) => {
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
      const allNoteIds = new Set(notes.map(note => note.id));
      setItemsToPrint(allNoteIds);
    } else {
      setItemsToPrint(new Set());
    }
  }

  const itemsForPreview = useMemo(() => {
    return Array.from(itemsToPrint).map(id => notes.find(n => n.id === id)).filter(Boolean) as Note[];
  }, [itemsToPrint, notes]);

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
    const scrollableContainer = document.querySelector('.a4-page-container');
    if (!scrollableContainer) return;
    
    const contentElements = scrollableContainer.querySelectorAll('.content-container');
    if(contentElements.length === 0) return;

    observer.current = new IntersectionObserver((entries) => {
        if (isScrolling.current) return;
        
        const visibleEntries = entries.filter(entry => entry.isIntersecting);
        if (visibleEntries.length === 0) return;

        // Find the entry that is most visible in the viewport
        const mostVisibleEntry = visibleEntries.reduce((prev, current) => 
            (prev.intersectionRatio > current.intersectionRatio) ? prev : current
        );
        
        if (mostVisibleEntry) {
            const id = mostVisibleEntry.target.id;
            const paper = allPapers.find(p => 
              p.id === id || 
              (p.content.hasOwnProperty('questions') ? (p.content as any).questions : [...(p.content as any).partA.questions, ...(p.content as any).partB.questions])
              .some((q: any) => q.id === id)
            );

            if (paper) {
              const itemIsPaper = isPaper(allContent.find(item => item.id === id) || {});
              if (itemIsPaper) {
                  setSelectedItemId(id);
              }
            } else {
               setSelectedItemId(id);
            }
        }
    }, { root: scrollableContainer, threshold: [0.1, 0.5, 0.9] });

    contentElements.forEach(el => observer.current?.observe(el));

    return () => {
        contentElements.forEach(el => observer.current?.unobserve(el));
    };
  }, [filteredContent, isMounted, currentSelectedItem]); // Re-run when view mode changes
  
  if (!isMounted) return null;

  const renderSearchResults = () => (
     <SidebarMenu>
      {filteredContent.map((item) => (
        <ContentMenuItem 
          key={item.id}
          item={item}
          selectedItemId={selectedItemId}
          isPrintMode={isPrintMode}
          onItemSelect={handleItemSelect}
          onPrintSelect={handlePrintSelect}
          itemsToPrint={itemsToPrint}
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
          selectedItemId={selectedItemId}
          isPrintMode={isPrintMode}
          onItemSelect={handleItemSelect}
          onPrintSelect={handlePrintSelect}
          itemsToPrint={itemsToPrint}
        />
      ))}
      <SidebarSeparator />
       <SectionMenuItem
        title="Past Papers"
        icon={FileClock}
        items={data.pastPapers}
        selectedItemId={selectedItemId}
        isPrintMode={isPrintMode}
        onItemSelect={handleItemSelect}
        onPrintSelect={handlePrintSelect}
        itemsToPrint={itemsToPrint}
      />
      <SectionMenuItem
        title="Model Papers"
        icon={Clipboard}
        items={data.modelPapers}
        selectedItemId={selectedItemId}
        isPrintMode={isPrintMode}
        onItemSelect={handleItemSelect}
        onPrintSelect={handlePrintSelect}
        itemsToPrint={itemsToPrint}
      />
      <SectionMenuItem
        title="Tools"
        icon={Wrench}
        items={data.tools}
        selectedItemId={selectedItemId}
        isPrintMode={isPrintMode}
        onItemSelect={handleItemSelect}
        onPrintSelect={handlePrintSelect}
        itemsToPrint={itemsToPrint}
      />
    </SidebarMenu>
  );
  
  const renderContent = () => {
    if (isPrintMode) {
      return <PrintPreview notes={itemsForPreview} printSettings={printSettings} />;
    }

    if (filteredContent.length === 0) {
      return (
         <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
          <BookOpen className="h-16 w-16 mb-4" />
          <h2 className="text-2xl font-semibold font-headline">No Results</h2>
          <p>Try a different search term.</p>
        </div>
      );
    }
    
    // If a single paper is selected (not in search mode), show only that paper.
    if (!searchTerm && currentSelectedItem && isPaper(currentSelectedItem)) {
      return (
        <div id={currentSelectedItem.id} className="content-container md:min-h-0 min-h-screen">
          <PaperView paper={currentSelectedItem} onNoteLinkClick={(noteId) => handleItemSelect(noteId, 'note')} />
        </div>
      );
    }

    // If a single note is selected or we are in search mode, show the list.
    return (
      <div>
        {filteredContent.map(item => (
          <div id={item.id} key={item.id} className="content-container md:min-h-0 min-h-screen">
            {isPaper(item) 
              ? <PaperView paper={item} onNoteLinkClick={(noteId) => handleItemSelect(noteId, 'note')} />
              : <LazyNoteView note={item} onQuestionLinkClick={(questionId) => handleItemSelect(questionId, 'question')} printSettings={printSettings} />}
          </div>
        ))}
      </div>
    );
  };


  return (
    <SidebarProvider>
      <TooltipProvider>
        <div className="flex flex-col h-screen bg-background font-body">
            <header className="flex h-14 items-center gap-4 border-b bg-background px-4 lg:h-[60px] lg:px-6">
                <SidebarTrigger className="md:hidden" />
                <div className="flex-1">
                    {/* Header content can go here if needed */}
                </div>
            </header>
            <div className="flex flex-1 overflow-hidden">
                <Sidebar className="no-print">
                    <SidebarHeader className="border-b border-sidebar-border">
                        <div className="flex items-center justify-between p-2">
                            <div className="flex items-center gap-2">
                                <Logo className="h-8 w-8 text-primary" />
                                <h1 className="text-xl font-headline font-semibold">ICTNote</h1>
                            </div>
                            <SidebarTrigger className="hidden md:flex" />
                        </div>
                    </SidebarHeader>
                    <SidebarContent className="p-2">
                    <div className="relative mb-2">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                        placeholder="Search..."
                        className="pl-9"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <ScrollArea className="h-[calc(100vh-390px)]">
                        {searchTerm ? renderSearchResults() : renderStructuredMenu()}
                    </ScrollArea>
                        {isPrintMode && (
                        <div className="p-2 border-t border-sidebar-border mt-auto">
                            <div className="flex items-center space-x-2 p-2">
                                <Checkbox 
                                id="select-all" 
                                onCheckedChange={handleSelectAllForPrint}
                                checked={itemsToPrint.size === notes.length && notes.length > 0}
                                />
                                <Label
                                htmlFor="select-all"
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                Select all notes
                                </Label>
                            </div>
                            <div className="flex items-center space-x-2 p-2">
                                <Checkbox 
                                id="include-questions" 
                                checked={printSettings.includeQuestions}
                                onCheckedChange={(checked) => setPrintSettings(prev => ({...prev, includeQuestions: !!checked}))}
                                />
                                <Label
                                htmlFor="include-questions"
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                Include past paper questions
                                </Label>
                            </div>
                            <div className="flex items-center space-x-2 p-2">
                                <Checkbox
                                id="include-activities"
                                checked={printSettings.includeActivities}
                                onCheckedChange={(checked) => setPrintSettings(prev => ({...prev, includeActivities: !!checked}))}
                                />
                                <Label
                                htmlFor="include-activities"
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                Include activities
                                </Label>
                            </div>
                            <div className="flex items-center gap-2 mt-2">
                                <Button variant="outline" onClick={() => setPrintMode(false)} size="sm" className="w-full">
                                <X className="mr-2 h-4 w-4" />
                                Cancel
                                </Button>
                                <Button onClick={handlePrint} size="sm" disabled={itemsForPreview.length === 0} className="w-full">
                                <Printer className="mr-2 h-4 w-4" />
                                Print ({itemsForPreview.length})
                                </Button>
                            </div>
                        </div>
                        )}
                    </SidebarContent>
                    <SidebarFooter className="p-2 border-t border-sidebar-border mt-auto">
                    <div className="flex items-center justify-between p-2">
                        <Label htmlFor="print-mode" className="flex items-center gap-2 cursor-pointer">
                        <Printer className="h-4 w-4" />
                        <span>Print Mode</span>
                        </Label>
                        <Switch id="print-mode" checked={isPrintMode} onCheckedChange={setPrintMode} />
                    </div>
                    <div className="flex items-center justify-between p-2">
                        <Label className="flex items-center gap-2">
                            <Tooltip>
                                <TooltipTrigger asChild>
                                <Button variant="ghost" size="icon" onClick={toggleFullscreen}>
                                        {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
                                    </Button>                  
                                </TooltipTrigger>
                                <TooltipContent side="right" align="center">
                                    <p>{isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}</p>
                                </TooltipContent>
                            </Tooltip>
                        </Label>
                        <ThemeToggle />
                    </div>
                    </SidebarFooter>
                </Sidebar>

                <SidebarInset>
                    <main className="flex-1 a4-page-container">
                        {renderContent()}
                    </main>
                </SidebarInset>
            </div>
        </div>
      </TooltipProvider>
    </SidebarProvider>
  );
}

    