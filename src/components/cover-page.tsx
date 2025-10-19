
"use client";

import { useState, useEffect, useRef, MouseEvent } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Bookmark, CheckSquare, Clock, FileText, Book, ArrowRight } from 'lucide-react';
import { allContent, data } from '@/lib/data';
import type { Topic, Note, Paper } from '@/lib/types';
import { Progress } from './ui/progress';
import { useProgressStore } from '@/hooks/use-progress-store';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CoverPageProps {
    onItemSelect: (id: string, type: 'note' | 'paper' | 'topic' | 'cover-page') => void;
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
    const ref = useRef<HTMLDivElement>(null);
    const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  
    const handleMouseMove = (event: MouseEvent) => {
      const rect = ref.current?.getBoundingClientRect();
      if (rect) {
        setMousePosition({
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
        });
      }
    };
  
    const handleMouseLeave = () => {
      setMousePosition({ x: -100, y: -100 });
    };
  
    return (
      <Card
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={cn(
          "relative overflow-hidden transition-all duration-300",
          className
        )}
      >
        <div
          className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300"
          style={{
            opacity: mousePosition.x > -100 ? 1 : 0,
            background: `radial-gradient(300px at ${mousePosition.x}px ${mousePosition.y}px, hsla(var(--primary) / 0.1), transparent 80%)`,
          }}
        />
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
        <div className="a4-page bg-transparent shadow-none">
            <div className="relative text-center mb-16 py-16 overflow-hidden">
                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="font-headline text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-primary via-foreground/80 to-primary animated-gradient"
                    style={{
                        WebkitTextFillColor: 'transparent',
                        WebkitBackgroundClip: 'text',
                        textShadow: '0px 0px 15px hsla(var(--primary) / 0.3)',
                    }}
                >
                    All Bits of ICT
                </motion.h1>
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-muted-foreground mt-4 font-body text-lg md:text-xl"
                >
                    Your Digital Notebook for A/L ICT
                </motion.p>
                 <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_500px_at_50%_200px,hsl(var(--primary)/0.1),transparent)]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <SpotlightCard className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Clock className="h-5 w-5" /> Recently Viewed</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {lastViewedItems.length > 0 ? (
                            <ul className="space-y-2">
                                {lastViewedItems.map(item => (
                                    <li key={`recent-${item.id}`}>
                                        <Button variant="link" className="p-0 h-auto font-normal text-muted-foreground hover:text-primary" onClick={() => onItemSelect(item.id, isPaper(item) ? 'paper' : 'note')}>
                                            {isPaper(item) ? <Book className="mr-2 h-4 w-4" /> : <FileText className="mr-2 h-4 w-4" />}
                                            {item.title}
                                        </Button>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-sm text-muted-foreground">No recent items. Start reading to see them here.</p>
                        )}
                    </CardContent>
                </SpotlightCard>
                
                <SpotlightCard className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Bookmark className="h-5 w-5" /> Bookmarks</CardTitle>
                    </CardHeader>
                    <CardContent>
                         {bookmarkedItems.length > 0 ? (
                            <ul className="space-y-2">
                                {bookmarkedItems.map(item => (
                                    <li key={`bookmark-${item.id}`}>
                                        <Button variant="link" className="p-0 h-auto font-normal text-muted-foreground hover:text-primary" onClick={() => onItemSelect(item.id, isPaper(item) ? 'paper' : 'note')}>
                                             {isPaper(item) ? <Book className="mr-2 h-4 w-4" /> : <FileText className="mr-2 h-4 w-4" />}
                                            {item.title}
                                        </Button>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-sm text-muted-foreground">You have no bookmarks yet.</p>
                        )}
                    </CardContent>
                </SpotlightCard>

                <SpotlightCard className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><CheckSquare className="h-5 w-5" /> Syllabus Progress</CardTitle>
                        <CardDescription>{completedTopics.length} of {allTopics.length} topics completed.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Progress value={progress} className="w-full" />
                        <p className="text-sm font-bold mt-2 text-right">{Math.round(progress)}%</p>
                    </CardContent>
                </SpotlightCard>
            </div>

            <div className="mt-16">
                 <h2 className="font-headline text-3xl font-bold text-center mb-8">Table of Contents</h2>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                     {data.topics.map((topic, index) => (
                         <SpotlightCard key={topic.id} className="group">
                             <CardHeader>
                                 <CardTitle className="flex items-start gap-3">
                                      <span className="text-2xl font-bold text-primary/50">{(index + 1).toString().padStart(2, '0')}</span>
                                      <span>{topic.title}</span>
                                 </CardTitle>
                             </CardHeader>
                             <CardContent>
                                 <Button variant="link" className="p-0 h-auto font-semibold" onClick={() => onItemSelect(topic.id, 'topic')}>
                                     Go to Chapter <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                 </Button>
                             </CardContent>
                         </SpotlightCard>
                     ))}
                 </div>
            </div>
        </div>
    );
};
