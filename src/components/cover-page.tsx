
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Bookmark, CheckSquare, Clock, FileText, Book } from 'lucide-react';
import { allContent, data } from '@/lib/data';
import type { Topic, Note, Paper } from '@/lib/types';
import { Progress } from './ui/progress';

interface CoverPageProps {
    lastViewedIds: string[];
    onItemSelect: (id: string) => void;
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

export const CoverPage = () => {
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
    }, []);

    const handleBookmarkToggle = (id: string) => {
        const newBookmarks = bookmarks.includes(id)
            ? bookmarks.filter(b => b !== id)
            : [...bookmarks, id];
        setBookmarks(newBookmarks);
        localStorage.setItem('bookmarks', JSON.stringify(newBookmarks));
    };
    
    const handleTopicToggle = (id: string) => {
        const newCompleted = completedTopics.includes(id)
            ? completedTopics.filter(t => t !== id)
            : [...completedTopics, id];
        setCompletedTopics(newCompleted);
        localStorage.setItem('completedTopics', JSON.stringify(newCompleted));
    };

    const lastViewedItems = lastViewed
        .map(id => allContent.find(item => item.id === id))
        .filter((item): item is Note | Paper => !!item);

    const bookmarkedItems = bookmarks
        .map(id => allContent.find(item => item.id === id))
        .filter((item): item is Note | Paper => !!item);

    const allTopics = flattenTopics(data.topics);
    const progress = allTopics.length > 0 ? (completedTopics.length / allTopics.length) * 100 : 0;
    
    const isPaper = (item: Note | Paper): item is Paper => 'year' in item;

    return (
        <div className="a4-page">
            <div className="border-4 border-foreground dark:border-muted-foreground p-2 min-h-full flex flex-col">
                <div className="border-2 border-foreground dark:border-muted-foreground p-6 min-h-full text-center flex flex-col items-center justify-center">
                    <h1 className="font-headline text-5xl font-bold tracking-tight">ICTNote</h1>
                    <p className="text-muted-foreground mt-2 font-body text-lg">Your Digital Notebook for A/L ICT</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 w-full text-left">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2"><Clock className="h-5 w-5" /> Recently Viewed</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {lastViewedItems.length > 0 ? (
                                    <ul className="space-y-2">
                                        {lastViewedItems.map(item => (
                                            <li key={`recent-${item.id}`}>
                                                <Button variant="link" className="p-0 h-auto" onClick={() => {
                                                    const contentElement = document.getElementById(item.id);
                                                    contentElement?.scrollIntoView({ behavior: 'smooth' });
                                                }}>
                                                    {isPaper(item) ? <Book className="mr-2 h-4 w-4" /> : <FileText className="mr-2 h-4 w-4" />}
                                                    {item.title}
                                                </Button>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-sm text-muted-foreground">No recent items.</p>
                                )}
                            </CardContent>
                        </Card>
                        
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2"><Bookmark className="h-5 w-5" /> Bookmarks</CardTitle>
                            </CardHeader>
                            <CardContent>
                                 {bookmarkedItems.length > 0 ? (
                                    <ul className="space-y-2">
                                        {bookmarkedItems.map(item => (
                                            <li key={`bookmark-${item.id}`}>
                                                <Button variant="link" className="p-0 h-auto" onClick={() => {
                                                     const contentElement = document.getElementById(item.id);
                                                    contentElement?.scrollIntoView({ behavior: 'smooth' });
                                                }}>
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

                        <Card>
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
            </div>
        </div>
    );
};
