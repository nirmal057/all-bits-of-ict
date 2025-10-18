
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Bookmark, CheckSquare, Clock, FileText, Book } from 'lucide-react';
import { allContent, data } from '@/lib/data';
import type { Topic, Note, Paper } from '@/lib/types';
import { Progress } from './ui/progress';

interface CoverPageProps {
    onItemSelect: (id: string, type: 'note' | 'paper') => void;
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

export const CoverPage = ({ onItemSelect }: CoverPageProps) => {
    const [lastViewed, setLastViewed] = useState<string[]>([]);
    const [bookmarks, setBookmarks] = useState<string[]>([]);
    const [completedTopics, setCompletedTopics] = useState<string[]>([]);

    useEffect(() => {
        const storedLastViewed = localStorage.getItem('lastViewed');
        if (storedLastViewed) setLastViewed(JSON.parse(storedLastViewed));

        const storedBookmarks = localStorage.getItem('bookmarks');
        if (storedBookmarks) setBookmarks(JSON.parse(storedBookmarks));
        
        const storedCompleted = localStorage.getItem('completedTopics');
        if (storedCompleted) setCompletedTopics(JSON.parse(storedCompleted));

        // Update last viewed on mount
         const handleStorageChange = () => {
            const stored = localStorage.getItem('lastViewed');
            if (stored) {
                setLastViewed(JSON.parse(stored));
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);

    }, []);
    
    const lastViewedItems = lastViewed
        .map(id => allContent.find(item => item.id === id))
        .filter((item): item is Note | Paper => !!item)
        .slice(0, 5); // Limit to 5 items

    const bookmarkedItems = bookmarks
        .map(id => allContent.find(item => item.id === id))
        .filter((item): item is Note | Paper => !!item);

    const allTopics = flattenTopics(data.topics);
    const progress = allTopics.length > 0 ? (completedTopics.length / allTopics.length) * 100 : 0;
    
    const isPaper = (item: Note | Paper): item is Paper => 'year' in item;

    return (
        <div className="a4-page bg-transparent shadow-none">
            <div className="text-center mb-12">
                <h1 className="font-headline text-5xl font-bold tracking-tight">ICTNote</h1>
                <p className="text-muted-foreground mt-2 font-body text-lg">Your Digital Notebook for A/L ICT</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Clock className="h-5 w-5" /> Recently Viewed</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {lastViewedItems.length > 0 ? (
                            <ul className="space-y-2">
                                {lastViewedItems.map(item => (
                                    <li key={`recent-${item.id}`}>
                                        <Button variant="link" className="p-0 h-auto" onClick={() => onItemSelect(item.id, isPaper(item) ? 'paper' : 'note')}>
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
                </Card>
                
                <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Bookmark className="h-5 w-5" /> Bookmarks</CardTitle>
                    </CardHeader>
                    <CardContent>
                         {bookmarkedItems.length > 0 ? (
                            <ul className="space-y-2">
                                {bookmarkedItems.map(item => (
                                    <li key={`bookmark-${item.id}`}>
                                        <Button variant="link" className="p-0 h-auto" onClick={() => onItemSelect(item.id, isPaper(item) ? 'paper' : 'note')}>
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
                </Card>

                <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><CheckSquare className="h-5 w-5" /> Syllabus Progress</CardTitle>
                        <CardDescription>{completedTopics.length} of {allTopics.length} topics completed.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Progress value={progress} className="w-full" />
                        <p className="text-sm font-bold mt-2 text-right">{Math.round(progress)}%</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
