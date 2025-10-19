
"use client";

import { useState, useEffect, useRef, MouseEvent } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Bookmark, CheckSquare, Clock, FileText, Book, ArrowRight, Notebook, BookCopy, Construction } from 'lucide-react';
import { allContent, data } from '@/lib/data';
import type { Topic, Note, Paper } from '@/lib/types';
import { Progress } from './ui/progress';
import { useProgressStore } from '@/hooks/use-progress-store';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Logo } from './icons';

interface CoverPageProps {
    onItemSelect: (id: string, type: 'note' | 'paper' | 'topic' | 'cover-page' | 'toc-page') => void;
}

const flattenTopics = (topics: Topic[]): Topic[] => {
    let flat: Topic[] = [];
    topics.forEach(topic => {
        flat.push(topic);
        if (topic.subTopics) {
            flat = flat.concat(flattenTopics(topic.subTopics));
        }
    });
    return flat;
};

const SpotlightCard = ({
    children,
    className,
  }: {
    children: React.ReactNode;
    className?: string;
  }) => {
    return (
      <Card
        className={cn(
          "overflow-hidden transition-all duration-300 bg-card hover:bg-card/90 hover:shadow-lg",
          className
        )}
      >
        {children}
      </Card>
    );
  };


export const CoverPage = ({ onItemSelect }: CoverPageProps) => {
    const { bookmarks, completedTopics, lastViewed, initialized } = useProgressStore();
    
    const lastViewedItems = lastViewed
        .map(id => allContent.find(item => item.id === id))
        .filter((item): item is Note | Paper => !!item)
        .slice(0, 5); 

    const bookmarkedItems = bookmarks
        .map(id => allContent.find(item => item.id === id))
        .filter((item): item is Note | Paper => !!item);

    const allTopics = flattenTopics(data.topics);
    const progress = allTopics.length > 0 ? (completedTopics.length / allTopics.length) * 100 : 0;
    
    const isPaper = (item: Note | Paper): item is Paper => 'year' in item;
    
    if (!initialized) {
        return <div className="a4-page flex items-center justify-center"><p>Loading Dashboard...</p></div>
    }

    return (
        <div className="a4-page bg-transparent shadow-none border-0">
             <div className="text-center mb-16 py-8">
                <div className="flex flex-col items-center justify-center">
                    <Logo className="h-16 w-16 mb-4 text-primary" />
                    <h1 className="font-headline text-5xl md:text-6xl font-bold tracking-tight text-foreground">
                        All Bits of ICT
                    </h1>
                    <p className="text-muted-foreground mt-4 font-body text-lg md:text-xl max-w-2xl mx-auto">
                        Your digital notebook for A/L ICT studies. Track progress, review papers, and master the curriculum.
                    </p>
                    <div className="flex gap-4 mt-8">
                        <Button size="lg" onClick={() => onItemSelect('toc-page', 'toc-page')}>
                            <BookCopy className="mr-2 h-5 w-5" />
                            Syllabus Notes
                        </Button>
                         <Button size="lg" variant="outline" onClick={() => onItemSelect('toc-page', 'toc-page')}>
                           <Book className="mr-2 h-5 w-5" />
                           Past Papers
                        </Button>
                        <Button size="lg" variant="outline" onClick={() => onItemSelect('toc-page', 'toc-page')}>
                            <Construction className="mr-2 h-5 w-5" />
                           Interactive Tools
                        </Button>
                    </div>
                </div>
            </div>

            <h2 className="font-headline text-3xl font-bold mb-4">My Learning</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 <SpotlightCard className="md:col-span-1 lg:col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center text-lg gap-3">
                            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-md"><Clock className="h-6 w-6 text-blue-600 dark:text-blue-400" /></div>
                            Recently Viewed
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {lastViewedItems.length > 0 ? (
                            <ul className="space-y-2">
                                {lastViewedItems.map(item => (
                                    <li key={`recent-${item.id}`}>
                                        <Button variant="link" className="p-0 h-auto font-normal text-muted-foreground hover:text-primary justify-start text-left" onClick={() => onItemSelect(item.id, isPaper(item) ? 'paper' : 'note')}>
                                            {isPaper(item) ? <Book className="mr-2 h-4 w-4" /> : <FileText className="mr-2 h-4 w-4" />}
                                            <span className="truncate">{item.title}</span>
                                        </Button>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-sm text-muted-foreground">No recent items. Start reading to see them here.</p>
                        )}
                    </CardContent>
                </SpotlightCard>
                
                <SpotlightCard className="md:col-span-1 lg:col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center text-lg gap-3">
                           <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-md"><Bookmark className="h-6 w-6 text-yellow-600 dark:text-yellow-400" /></div>
                           Bookmarks
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                         {bookmarkedItems.length > 0 ? (
                            <ul className="space-y-2">
                                {bookmarkedItems.slice(0, 5).map(item => (
                                    <li key={`bookmark-${item.id}`}>
                                        <Button variant="link" className="p-0 h-auto font-normal text-muted-foreground hover:text-primary justify-start text-left" onClick={() => onItemSelect(item.id, isPaper(item) ? 'paper' : 'note')}>
                                             {isPaper(item) ? <Book className="mr-2 h-4 w-4" /> : <FileText className="mr-2 h-4 w-4" />}
                                            <span className="truncate">{item.title}</span>
                                        </Button>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-sm text-muted-foreground">You have no bookmarks yet.</p>
                        )}
                    </CardContent>
                </SpotlightCard>

                <SpotlightCard className="md:col-span-2 lg:col-span-1">
                     <CardHeader>
                        <CardTitle className="flex items-center text-lg gap-3">
                             <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-md"><CheckSquare className="h-6 w-6 text-green-600 dark:text-green-400" /></div>
                             Syllabus Progress
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">{completedTopics.length} of {allTopics.length} topics completed.</p>
                        <Progress value={progress} className="w-full mt-2" />
                        <p className="text-sm font-bold mt-2 text-right">{Math.round(progress)}%</p>
                    </CardContent>
                </SpotlightCard>
            </div>

            <div className="mt-16">
                 <h2 className="font-headline text-3xl font-bold mb-4">Table of Contents</h2>
                 <p className="text-muted-foreground mb-6 max-w-2xl">Browse the main chapters of the A/L ICT curriculum. Select a chapter to start learning.</p>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                     {data.topics.map((topic, index) => (
                         <SpotlightCard key={topic.id} className="group flex flex-col">
                             <CardHeader className="flex-grow">
                                 <CardTitle className="flex items-start gap-3 text-lg">
                                      <span className="text-2xl font-bold text-primary/70 dark:text-primary/50">{(index + 1).toString().padStart(2, '0')}</span>
                                      <span>{topic.title}</span>
                                 </CardTitle>
                             </CardHeader>
                             <CardContent>
                                 <Button variant="outline" className="w-full" onClick={() => onItemSelect(topic.id, 'topic')}>
                                     Go to Chapter <ArrowRight className="ml-2 h-4 w-4" />
                                 </Button>
                             </CardContent>
                         </SpotlightCard>
                     ))}
                 </div>
            </div>
        </div>
    );
};
