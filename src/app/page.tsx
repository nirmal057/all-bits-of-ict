
"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import { data, allContent, allNotes, allPapers } from "@/lib/data";
import type { Note, Paper } from "@/lib/types";
import { LazyNoteView } from "@/components/lazy-note-view";
import { PaperView } from "@/components/paper-view";
import { BookOpen, Menu } from "lucide-react";
import { Logo } from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";
import { TableOfContents } from "@/components/table-of-contents";
import { Button } from "@/components/ui/button";

// Helper to check if an item is a Paper
function isPaper(item: Note | Paper): item is Paper {
  return 'year' in item && 'content' in item && 'subject' in item;
}

export default function ICTNotePage() {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(data.topics[0]?.subTopics?.[0]?.notes?.[0]?.id || data.topics[0]?.notes?.[0]?.id || null);
  const [isMounted, setIsMounted] = useState(false);
  const [isTocOpen, setIsTocOpen] = useState(false);
  const isScrolling = useRef(false);
  const contentRefs = useRef<Record<string, HTMLDivElement>>({});

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
        (entries) => {
            if (isScrolling.current) return;
            for (const entry of entries) {
                if (entry.isIntersecting) {
                   setSelectedItemId(entry.target.id);
                   break; 
                }
            }
        },
        { threshold: 0.2, rootMargin: "-40% 0px -60% 0px" } // Trigger when item is in the middle 20% of the viewport
    );

    const currentRefs = Object.values(contentRefs.current);
    if (currentRefs.length > 0) {
      currentRefs.forEach(ref => {
        if(ref) observer.observe(ref);
      });
    }

    return () => {
       if (currentRefs.length > 0) {
        currentRefs.forEach(ref => {
          if(ref) observer.unobserve(ref);
        });
      }
    };
  }, [isMounted]);


  const currentSelectedItem = useMemo(() => {
    if (!selectedItemId) return null;
    return allContent.find(item => item.id === selectedItemId);
  }, [selectedItemId]);

  const handleItemSelect = (id: string, type: 'note' | 'paper' | 'question' | 'tool') => {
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
    setIsTocOpen(false);
    
    // DOM update might take a cycle, so scroll after a timeout
    setTimeout(() => {
        const targetElement = document.getElementById(type === 'question' ? id : elementId);
        targetElement?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        setTimeout(() => {
          isScrolling.current = false;
        }, 1000); // Prevent observer from firing while scrolling
    }, 100);
  }

  if (!isMounted) return null;

  const renderContent = () => {
    if (allContent.length === 0) {
      return (
         <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
          <BookOpen className="h-16 w-16 mb-4" />
          <h2 className="text-2xl font-semibold font-headline">No Content</h2>
          <p>There are no notes or papers to display.</p>
        </div>
      );
    }
    
    // If a single paper is selected, show only that paper.
    if (currentSelectedItem && isPaper(currentSelectedItem)) {
      return (
        <div ref={el => { if(el) contentRefs.current[currentSelectedItem.id] = el }} id={currentSelectedItem.id} className="content-container md:min-h-0 min-h-screen">
          <PaperView paper={currentSelectedItem} onNoteLinkClick={(noteId) => handleItemSelect(noteId, 'note')} />
        </div>
      );
    }

    // Show the list of all content.
    return (
      <div>
        {allContent.map(item => (
          <div ref={el => { if(el) contentRefs.current[item.id] = el }} id={item.id} key={item.id} className="content-container md:min-h-0 min-h-screen">
            {isPaper(item) 
              ? <PaperView paper={item} onNoteLinkClick={(noteId) => handleItemSelect(noteId, 'note')} />
              : <LazyNoteView note={item} onQuestionLinkClick={(questionId) => handleItemSelect(questionId, 'question')} />}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-col h-screen">
        <TableOfContents 
          data={data} 
          isOpen={isTocOpen} 
          onOpenChange={setIsTocOpen}
          onItemSelect={handleItemSelect}
          selectedItemId={selectedItemId}
        />
        <header className="sticky top-0 z-10 border-b bg-background">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <div className="flex items-center gap-2 font-semibold">
                    <Button variant="ghost" size="icon" onClick={() => setIsTocOpen(true)} className="md:hidden">
                        <Menu className="h-6 w-6" />
                    </Button>
                    <Logo className="h-6 w-6" />
                    <span className="font-headline">ICTNote</span>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" onClick={() => setIsTocOpen(true)} className="hidden md:flex">
                        <Menu className="mr-2 h-4 w-4" />
                        Table of Contents
                    </Button>
                    <ThemeToggle />
                </div>
            </div>
        </header>
        <main className="overflow-y-auto">
            <div className="a4-page-container">
                {renderContent()}
            </div>
        </main>
    </div>
  );
}
