
"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import { data, allContent, allNotes, allPapers } from "@/lib/data";
import type { Note, Paper } from "@/lib/types";
import { LazyNoteView } from "@/components/lazy-note-view";
import { PaperView } from "@/components/paper-view";
import { BookOpen, Menu, Home } from "lucide-react";
import { Logo } from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";
import { TableOfContents } from "@/components/table-of-contents";
import { Button } from "@/components/ui/button";
import { CoverPage } from "@/components/cover-page";
import { TableOfContentsPage } from "@/components/table-of-contents-page";

// Helper to check if an item is a Paper
function isPaper(item: Note | Paper): item is Paper {
  return 'year' in item;
}

export default function ICTNotePage() {
  const [selectedItemId, setSelectedItemId] = useState<string | null>("cover-page");
  const [isMounted, setIsMounted] = useState(false);
  const [isTocOpen, setIsTocOpen] = useState(false);
  const isScrolling = useRef(false);
  const contentRefs = useRef<Record<string, HTMLDivElement | null>>({});
  
  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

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
        { threshold: 0.2, rootMargin: "-40% 0px -60% 0px" }
    );

    const currentRefs = Object.values(contentRefs.current);
    currentRefs.forEach(ref => {
      if(ref) observer.observe(ref);
    });

    return () => {
      currentRefs.forEach(ref => {
        if(ref) observer.unobserve(ref);
      });
    };
  }, [isMounted]);


  const currentSelectedItem = useMemo(() => {
    if (!selectedItemId) return null;
    if (selectedItemId === 'cover-page') return { id: 'cover-page', title: 'Cover Page' };
    if (selectedItemId === 'toc-page') return { id: 'toc-page', title: 'Table of Contents' };
    return allContent.find(item => item.id === selectedItemId);
  }, [selectedItemId]);

  const handleItemSelect = (id: string, type: 'note' | 'paper' | 'question' | 'tool' | 'cover-page' | 'toc-page') => {
    isScrolling.current = true;
    
    let elementId = id;
    if (type === 'question') {
      const paper = allPapers.find(p => 
        (p.content.hasOwnProperty('questions') ? (p.content as any).questions : [...(p.content as any).partA.questions, ...(p.content as any).partB.questions])
        .some((q: any) => q.id === id)
      );
      if (paper) {
        elementId = paper.id;
      }
    }
    
    if(type === 'paper'){
       setSelectedItemId(elementId);
    } else {
       setSelectedItemId(id);
    }

    setIsTocOpen(false);
    
    setTimeout(() => {
        const targetElement = document.getElementById(id);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        
        setTimeout(() => {
          isScrolling.current = false;
        }, 1000); 
    }, 100);
  }

  const handleGoHome = () => {
      handleItemSelect("cover-page", 'cover-page');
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
    
    if (currentSelectedItem && isPaper(currentSelectedItem as any)) {
      return (
        <div ref={el => { if(el) contentRefs.current![currentSelectedItem.id] = el }} id={currentSelectedItem.id} className="content-container md:min-h-0 min-h-screen">
          <PaperView paper={currentSelectedItem as Paper} onNoteLinkClick={(noteId) => handleItemSelect(noteId, 'note')} />
        </div>
      );
    }

    const contentPages = [
      { id: "cover-page", component: <CoverPage onItemSelect={(id, type) => handleItemSelect(id, type as any)} /> },
      { id: "toc-page", component: <TableOfContentsPage onItemSelect={(id, type) => handleItemSelect(id, type as any)} /> },
      ...allContent.filter(item => !isPaper(item) && item.type !== 'tool').map(item => ({
        id: item.id,
        component: <LazyNoteView note={item as Note} onQuestionLinkClick={(questionId) => handleItemSelect(questionId, 'question')} />
      }))
    ];

    return (
      <div>
        {contentPages.map(({id, component}) => (
          <div ref={el => { contentRefs.current[id] = el }} id={id} key={id} className="content-container md:min-h-0 min-h-screen">
             {component}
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
          onItemSelect={(id, type) => handleItemSelect(id, type as any)}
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
                    <Button variant="ghost" size="icon" onClick={handleGoHome} aria-label="Go to Cover Page">
                        <Home className="h-5 w-5" />
                    </Button>
                    <Button variant="outline" onClick={() => setIsTocOpen(true)} className="hidden md:flex">
                        <Menu className="mr-2 h-4 w-4" />
                        Table of Contents
                    </Button>
                    <ThemeToggle />
                </div>
            </div>
        </header>
        <main className="flex-1 overflow-y-auto">
            <div className="a4-page-container">
                {renderContent()}
            </div>
        </main>
    </div>
  );
}
