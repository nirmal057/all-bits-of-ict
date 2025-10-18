
"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import { data, allContent, allNotes, allPapers } from "@/lib/data";
import type { Note, Paper, Topic } from "@/lib/types";
import { LazyNoteView } from "@/components/lazy-note-view";
import { PaperView } from "@/components/paper-view";
import { BookOpen, Menu, Home, BookCopy, ChevronRight, BookText } from "lucide-react";
import { Logo } from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";
import { TableOfContents } from "@/components/table-of-contents";
import { Button } from "@/components/ui/button";
import { CoverPage } from "@/components/cover-page";
import { TableOfContentsPage } from "@/components/table-of-contents-page";
import { GlossaryPage } from "@/components/glossary-page";

// Helper to check if an item is a Paper
function isPaper(item: Note | Paper | Topic): item is Paper {
  return 'year' in item;
}
function isTopic(item: Note | Paper | Topic): item is Topic {
  return 'subTopics' in item || ('notes' in item && !('type' in item));
}

const findParentTopic = (topics: Topic[], itemId: string): Topic | null => {
    for (const topic of topics) {
        if (topic.notes?.some(noteRef => (noteRef as any).id === itemId)) {
            return topic;
        }
        if (topic.subTopics) {
            const found = findParentTopic(topic.subTopics, itemId);
            if (found) return found;
        }
    }
    return null;
}


const ChapterPage = ({ topic, chapterNumber }: { topic: Topic, chapterNumber: number }) => (
    <div className="a4-page flex flex-col items-center justify-center text-center">
        <BookCopy className="h-16 w-16 text-muted-foreground mb-4" />
        <p className="text-sm font-semibold text-primary">Chapter {chapterNumber}</p>
        <h1 className="font-headline text-4xl font-bold mt-2">{topic.title}</h1>
    </div>
);


export default function ICTNotePage() {
  const [selectedItemId, setSelectedItemId] = useState<string | null>("cover-page");
  const [isMounted, setIsMounted] = useState(false);
  const [isTocOpen, setIsTocOpen] = useState(false);
  const isScrolling = useRef(false);
  const contentRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [activeNoteForForcedRender, setActiveNoteForForcedRender] = useState<string | null>(null);
  
  useEffect(() => {
    setIsMounted(true);
  }, []);
  
  useEffect(() => {
    if (!isMounted || isScrolling.current) return;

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


  const { currentSelectedItem, parentTopic } = useMemo(() => {
    if (!selectedItemId) return { currentSelectedItem: null, parentTopic: null };
    if (selectedItemId === 'cover-page') return { currentSelectedItem: { id: 'cover-page', title: 'Cover Page' }, parentTopic: null };
    if (selectedItemId === 'toc-page') return { currentSelectedItem: { id: 'toc-page', title: 'Table of Contents' }, parentTopic: null };
    if (selectedItemId === 'glossary-page') return { currentSelectedItem: { id: 'glossary-page', title: 'Glossary' }, parentTopic: null };
    
    const item = allNotes.find(i => i.id === selectedItemId) || allPapers.find(i => i.id === selectedItemId);
    let parent: Topic | null = null;
    if(item && !isPaper(item)) { // It's a note
        parent = findParentTopic(data.topics, item.id);
    }
    
    return { currentSelectedItem: item, parentTopic: parent };
  }, [selectedItemId]);

  const handleItemSelect = (id: string, type: 'note' | 'paper' | 'question' | 'tool' | 'cover-page' | 'toc-page' | 'topic' | 'glossary') => {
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
    
    setSelectedItemId(elementId);
    setActiveNoteForForcedRender(elementId);
    setIsTocOpen(false);
    
    // Defer scroll until after the next render cycle
    setTimeout(() => {
      const targetElement = document.getElementById(elementId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // After the scroll animation finishes (or a reasonable delay), allow the observer to work again.
        setTimeout(() => {
          isScrolling.current = false;
          setActiveNoteForForcedRender(null);
        }, 1000);
      } else {
        isScrolling.current = false;
      }
    }, 0);
  }

  const handleGoHome = () => {
      handleItemSelect("cover-page", 'cover-page');
  }

  if (!isMounted) return null;

  const renderContent = () => {
    const flattenedContent: { id: string; component: React.ReactNode }[] = [];

    const flattenTopics = (topics: Topic[], parentNumber?: string) => {
        topics.forEach((topic, index) => {
            const currentNumber = parentNumber ? `${parentNumber}.${index + 1}` : (index + 1).toString();
            
            const singleNoteMatch = topic.notes && topic.notes.length === 1 && allNotes.find(n => n.id === (topic.notes?.[0] as any)?.id && n.title === topic.title);

            if (!singleNoteMatch) {
               flattenedContent.push({
                    id: topic.id,
                    component: <ChapterPage topic={topic} chapterNumber={index + 1} />
                });
            }

            if (topic.notes) {
                topic.notes.forEach(noteRef => {
                    const note = allNotes.find(n => n.id === (noteRef as any).id);
                    if(note) {
                        flattenedContent.push({
                            id: note.id,
                            component: <LazyNoteView 
                                note={note} 
                                onQuestionLinkClick={(questionId) => handleItemSelect(questionId, 'question')} 
                                forceVisible={activeNoteForForcedRender === note.id}
                            />
                        });
                    }
                });
            }
            if (topic.subTopics) {
                flattenTopics(topic.subTopics, currentNumber);
            }
        });
    };

    flattenTopics(data.topics);

    const allRenderableItems = [
      { id: "cover-page", component: <CoverPage onItemSelect={(id, type) => handleItemSelect(id, type as any)} /> },
      { id: "toc-page", component: <TableOfContentsPage onItemSelect={(id, type) => handleItemSelect(id, type as any)} /> },
      { id: "glossary-page", component: <GlossaryPage onItemSelect={(id, type) => handleItemSelect(id, type as any)} /> },
      ...flattenedContent,
      ...data.pastPapers.map(paper => ({
        id: paper.id,
        component: <PaperView paper={paper} onNoteLinkClick={(noteId) => handleItemSelect(noteId, 'note')} />
      }))
    ];

    if (allContent.length === 0) {
      return (
         <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
          <BookOpen className="h-16 w-16 mb-4" />
          <h2 className="text-2xl font-semibold font-headline">No Content</h2>
          <p>There are no notes or papers to display.</p>
        </div>
      );
    }
    
    // De-duplicate items based on ID to handle cases where notes might appear in multiple topics
    const uniqueItems = allRenderableItems.filter((item, index, self) =>
        index === self.findIndex((t) => t.id === item.id)
    );

    return uniqueItems.map(({ id, component }) => (
        <div ref={el => { contentRefs.current[id] = el }} id={id} key={id} className="page-wrapper">
            {component}
        </div>
    ));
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
                    <div className="flex items-center gap-1 md:gap-2 text-sm text-muted-foreground truncate">
                        <Logo className="h-6 w-6 text-foreground" />
                        {currentSelectedItem?.id === 'glossary-page' ? (
                            <>
                                <ChevronRight className="h-4 w-4" />
                                <BookText className="h-4 w-4 text-foreground" />
                            </>
                        ) : currentSelectedItem && parentTopic ? (
                            <>
                                <ChevronRight className="h-4 w-4" />
                                <span className="hidden sm:inline truncate">{parentTopic.title}</span>
                                <span className="sm:hidden truncate">...</span>
                                <ChevronRight className="h-4 w-4" />
                            </>
                        ) : null}
                         <span className="font-semibold text-foreground truncate">
                            {currentSelectedItem ? currentSelectedItem.title : 'ICTNote'}
                         </span>
                    </div>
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
            <div className="page-container">
                {renderContent()}
            </div>
        </main>
    </div>
  );
}
