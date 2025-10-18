
"use client"

import { useEffect, useRef, useState } from "react";
import type { Note } from "@/lib/types";
import { NoteView } from "./note-view";
import { Skeleton } from "./ui/skeleton";

interface LazyNoteViewProps {
  note: Note;
  onQuestionLinkClick: (questionId: string) => void;
  printSettings?: { includeQuestions: boolean, includeActivities: boolean };
  forceVisible?: boolean;
}

const NoteSkeleton = () => (
    <div className="a4-page">
        <Skeleton className="h-10 w-3/4 mb-2" />
        <div className="flex gap-2 mb-8">
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-6 w-24" />
        </div>
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-5/6 mb-2" />
        <br />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-4/5 mb-2" />
        {/* You can add a skeleton for the image as well if needed */}
    </div>
);


export function LazyNoteView({ note, onQuestionLinkClick, printSettings, forceVisible = false }: LazyNoteViewProps) {
    const [isVisible, setIsVisible] = useState(forceVisible);
    const ref = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if(forceVisible) {
            setIsVisible(true);
            return;
        }
        
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            {
                rootMargin: "200px 0px", // Load content when it's 200px away from the viewport
            }
        );

        const currentRef = ref.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, [forceVisible]);
    
    useEffect(() => {
        if (forceVisible) {
            setIsVisible(true);
        }
    }, [forceVisible]);

    return (
        <div ref={ref}>
            {isVisible ? <NoteView note={note} onQuestionLinkClick={onQuestionLinkClick} printSettings={printSettings} /> : <NoteSkeleton />}
        </div>
    );
}
