
"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import { data, allNotes, allPapers } from "@/lib/data";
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
import { ScrollArea } from "@/components/ui/scroll-area";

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

const getNotesForTopic = (topic: Topic): Note[] => {
    let notes: Note[] = [];
    if (topic.notes) {
        notes = notes.concat(topic.notes.map(noteRef => allNotes.find(n => n.id === noteRef.id)).filter(n => n) as Note[]);
    }
    if (topic.subTopics) {
        topic.subTopics.forEach(subTopic => {
            notes = notes.concat(getNotesForTopic(subTopic));
        });
    }
    return notes;
}

const findTopicById = (topics: Topic[], id: string): Topic | null => {
    for (const topic of topics) {
        if (topic.id === id) return topic;
        if (topic.subTopics) {
            const found = findTopicById(topic.subTopics, id);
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
  const [activeContent, setActiveContent] = useState<(Note | Paper | Topic)[]>([]);
  const [isTocOpen, setIsTocOpen] = useState(false);
  const contentRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const mainScrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initially show the cover page
    handleItemSelect("cover-page", 'cover-page');
  }, []);
  
  useEffect(() => {
    if (selectedItemId && contentRefs.current[selectedItemId]) {
      setTimeout(() => {
        contentRefs.current[selectedItemId]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } else {
        mainScrollAreaRef.current?.scrollTo({ top: 0, behavior: 'smooth'});
    }
  }, [activeContent, selectedItemId]);


  const { currentSelectedItem, parentTopic } = useMemo(() => {
    if (!selectedItemId) return { currentSelectedItem: null, parentTopic: null };
    
    if (selectedItemId === 'cover-page') return { currentSelectedItem: { id: 'cover-page', title: 'Cover Page' }, parentTopic: null };
    if (selectedItemId === 'toc-page') return { currentSelectedItem: { id: 'toc-page', title: 'Table of Contents' }, parentTopic: null };
    if (selectedItemId === 'glossary-page') return { currentSelectedItem: { id: 'glossary-page', title: 'Glossary' }, parentTopic: null };
    
    const item = allNotes.find(i => i.id === selectedItemId) || allPapers.find(i => i.id === selectedItemId) || findTopicById(data.topics, selectedItemId);
    let parent: Topic | null = null;
    if(item && 'type' in item && item.type !== 'paper') { // It's a note
        parent = findParentTopic(data.topics, item.id);
    }
    
    return { currentSelectedItem: item, parentTopic: parent };
  }, [selectedItemId]);

 const handleItemSelect = (id: string, type: 'note' | 'paper' | 'question' | 'tool' | 'cover-page' | 'toc-page' | 'topic' | 'glossary') => {
    let contentToShow: (Note | Paper | Topic)[] = [];
    let finalSelectedId = id;

    switch(type) {
        case 'note':
            const noteParentTopic = findParentTopic(data.topics, id);
            if (noteParentTopic) {
                const topicWithNotes = findTopicById(data.topics, noteParentTopic.id);
                if (topicWithNotes) {
                     contentToShow = getNotesForTopic(topicWithNotes);
                }
            }
            break;
        case 'topic':
            const topic = findTopicById(data.topics, id);
            if (topic) {
                contentToShow = getNotesForTopic(topic);
                 // If topic is selected directly, scroll to the first note of that topic
                if (contentToShow.length > 0) {
                    finalSelectedId = contentToShow[0].id;
                } else {
                    finalSelectedId = id; // Fallback to topic id if no notes
                }
            }
            break;
        case 'paper':
            const paper = allPapers.find(p => p.id === id);
            if (paper) contentToShow = [paper];
            break;
        case 'cover-page':
            contentToShow = [{ id: 'cover-page', title: 'Cover Page' } as Topic];
            break;
        case 'toc-page':
            contentToShow = [{ id: 'toc-page', title: 'Table of Contents' } as Topic];
            break;
        case 'glossary':
             contentToShow = [{ id: 'glossary-page', title: 'Glossary' } as Topic];
            break;
        case 'tool':
            const toolNote = allNotes.find(n => n.id === id);
            if(toolNote) contentToShow = [toolNote];
            break;
        case 'question':
            const paperOfQuestion = allPapers.find(p => 
                (p.content.hasOwnProperty('questions') ? (p.content as any).questions : [...(p.content as any).partA.questions, ...(p.content as any).partB.questions])
                .some((q: any) => q.id === id)
            );
            if (paperOfQuestion) {
                contentToShow = [paperOfQuestion];
                finalSelectedId = id; // For scrolling to the specific question within the paper
            }
            break;
    }
    
    setActiveContent(contentToShow);
    setSelectedItemId(finalSelectedId);
    setIsTocOpen(false); // Close mobile TOC on selection
  };
  
  const handleGoHome = () => {
      handleItemSelect("cover-page", 'cover-page');
  }

  const renderContent = () => {
    if (activeContent.length === 0 && selectedItemId === 'cover-page') {
      return (
        <div ref={el => { contentRefs.current['cover-page'] = el }} id="cover-page" className="page-wrapper">
          <CoverPage onItemSelect={(id, type) => handleItemSelect(id, type as any)} />
        </div>
      );
    }
     if (activeContent.length === 0 && selectedItemId === 'toc-page') {
      return (
        <div ref={el => { contentRefs.current['toc-page'] = el }} id="toc-page" className="page-wrapper">
          <TableOfContentsPage onItemSelect={(id, type) => handleItemSelect(id, type as any)} />
        </div>
      );
    }
    if (activeContent.length === 0 && selectedItemId === 'glossary-page') {
      return (
        <div ref={el => { contentRefs.current['glossary-page'] = el }} id="glossary-page" className="page-wrapper">
          <GlossaryPage onItemSelect={(id, type) => handleItemSelect(id, type as any)} />
        </div>
      );
    }
     if (activeContent.length === 0) {
      return (
         <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
          <BookOpen className="h-16 w-16 mb-4" />
          <h2 className="text-2xl font-semibold font-headline">Select a topic</h2>
          <p>Please select a topic from the table of contents.</p>
        </div>
      );
    }

    return activeContent.map((item) => {
        const component = isPaper(item) 
          ? <PaperView paper={item} onNoteLinkClick={(noteId) => handleItemSelect(noteId, 'note')} />
          : <LazyNoteView note={item as Note} onQuestionLinkClick={(questionId) => handleItemSelect(questionId, 'question')} />;

        return (
            <div ref={el => { contentRefs.current[item.id] = el }} id={item.id} key={item.id} className="page-wrapper">
                {component}
            </div>
        );
    });
  };


  return (
    <div className="flex flex-col h-screen bg-muted/30">
        <header className="sticky top-0 z-20 border-b bg-background">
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
                    <ThemeToggle />
                </div>
            </div>
        </header>
        <div className="flex-1 flex overflow-hidden">
            <main className="flex-1 overflow-y-auto" ref={mainScrollAreaRef}>
                <div className="page-container">
                    {renderContent()}
                </div>
            </main>
            <aside className="hidden md:block w-[350px] lg:w-[400px] border-l bg-background overflow-y-auto">
                 <TableOfContents 
                    data={data} 
                    isOpen={true} 
                    onOpenChange={() => {}}
                    onItemSelect={(id, type) => handleItemSelect(id, type as any)}
                    selectedItemId={selectedItemId}
                    isSheet={false}
                />
            </aside>
        </div>
        {/* Mobile TOC Sheet */}
        <TableOfContents 
            data={data} 
            isOpen={isTocOpen} 
            onOpenChange={setIsTocOpen}
            onItemSelect={(id, type) => handleItemSelect(id, type as any)}
            selectedItemId={selectedItemId}
            isSheet={true}
        />
    </div>
  );
}
