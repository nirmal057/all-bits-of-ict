
"use client";

import {
  BookCopy,
  FileText,
  Clock,
  Bookmark,
  CheckSquare,
  Book,
  Construction,
  BookText,
  ArrowRight,
  Code,
  TrendingUp,
} from "lucide-react";
import { data, allContent, allNotes } from "@/lib/data";
import type { Topic, Note, Paper } from "@/lib/types";
import { useProgressStore } from "@/hooks/use-progress-store";
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";
import { Button } from "./ui/button";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";
import React, { useState } from "react";
import { ItemListDialog } from "./ui/item-list-dialog";
import { Highlighter } from "./ui/highlighter";
import { LineShadowText } from "./ui/line-shadow-text";
import { Progress } from "./ui/progress";

const isPaper = (item: Note | Paper): item is Paper => "year" in item;

// Helper to get all note IDs in syllabus order
const getSyllabusNoteOrder = (topics: Topic[]): string[] => {
  let noteIds: string[] = [];
  topics.forEach(topic => {
    if (topic.notes) {
      noteIds.push(...topic.notes.map(n => n.id));
    }
    if (topic.subTopics) {
      noteIds.push(...getSyllabusNoteOrder(topic.subTopics));
    }
  });
  return noteIds;
};
const syllabusOrder = getSyllabusNoteOrder(data.topics);

// Helper to find the next lesson
const findNextLesson = (completedTopics: string[]): Note | null => {
    for (const noteId of syllabusOrder) {
        if (!completedTopics.includes(noteId)) {
            return allNotes.find(note => note.id === noteId) || null;
        }
    }
    return null; // All lessons completed
};

export const CoverPage = ({
  onItemSelect,
  isCoverPage,
}: {
  onItemSelect: (
    id: string,
    type: "note" | "paper" | "topic" | "cover-page" | "toc-page" | "glossary"
  ) => void;
  isCoverPage: boolean;
}) => {
  const { activeTrack, tracks } = useProgressStore();
  const [isRecentModalOpen, setRecentModalOpen] = useState(false);
  const [isBookmarkModalOpen, setBookmarkModalOpen] = useState(false);

  const lastViewedItems = (activeTrack?.lastViewed || [])
    .map((id) => allContent.find((item) => item.id === id))
    .filter((item): item is Note | Paper => !!item);

  const bookmarkedItems = (activeTrack?.bookmarks || [])
    .map((id) => allContent.find((item) => item.id === id))
    .filter((item): item is Note | Paper => !!item);

  const features = [
    {
      Icon: FileText,
      name: "Syllabus Notes",
      description: "Dive deep into the A/L ICT curriculum with comprehensive and structured notes for every chapter.",
      href: "toc-page",
      cta: "View Notes",
      background: <img className="absolute -right-20 -top-20 opacity-60" />,
      className: "lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-2",
      onClick: () => onItemSelect("toc-page", "topic"),
    },
    {
      Icon: Book,
      name: "Past Papers",
      description: "Practice with a collection of past papers to sharpen your skills and test your knowledge.",
      href: "toc-page",
      cta: "View Papers",
      background: <img className="absolute -right-20 -top-20 opacity-60" />,
      className: "lg:col-start-2 lg:col-end-3 lg:row-start-1 lg:row-end-2",
       onClick: () => onItemSelect("toc-page", "paper"),
    },
    {
      Icon: Construction,
      name: "Interactive Tools",
      description: "Explore complex concepts with hands-on tools and simulators.",
      href: "toc-page",
      cta: "Explore Tools",
      background: <img className="absolute -right-20 -top-20 opacity-60" />,
      className: "lg:col-start-3 lg:col-end-4 lg:row-start-1 lg:row-end-2",
       onClick: () => onItemSelect("toc-page", "tool"),
    },
    {
      Icon: Clock,
      name: "Recently Viewed",
      description: "Quickly jump back to the notes and papers you last visited.",
      href: "/",
      cta: "See All",
      background: <img className="absolute -right-20 -top-20 opacity-60" />,
      className: "lg:col-start-1 lg:col-end-2 lg:row-start-2 lg:row-end-3",
       onClick: () => setRecentModalOpen(true),
      children: (
        <div className="pointer-events-auto">
            <ul className="space-y-2 mt-2">
                {lastViewedItems.length > 0 ? (
                    lastViewedItems.slice(0,5).map(item => (
                        <li key={`recent-${item.id}`}>
                            <Button variant="link" className="p-0 h-auto font-normal text-muted-foreground hover:text-primary justify-start text-left text-sm" onClick={() => onItemSelect(item.id, isPaper(item) ? 'paper' : 'note')}>
                                {isPaper(item) ? <Book className="mr-2 h-4 w-4" /> : <FileText className="mr-2 h-4 w-4" />}
                                <span className="truncate">{item.title}</span>
                            </Button>
                        </li>
                    ))
                ) : (
                    <p className="text-sm text-muted-foreground">No recent items.</p>
                )}
            </ul>
        </div>
      ),
    },
     {
      Icon: Bookmark,
      name: "Bookmarks",
      description: "Access your saved notes and questions for quick review.",
      href: "/",
      cta: "View All Bookmarks",
      background: <img className="absolute -right-20 -top-20 opacity-60" />,
      className: "lg:col-start-2 lg:col-end-4 lg:row-start-2 lg:row-end-3",
      onClick: () => setBookmarkModalOpen(true),
        children: (
         <div className="pointer-events-auto">
          <ul className="space-y-2 mt-2">
              {bookmarkedItems.length > 0 ? (
                  bookmarkedItems.slice(0, 5).map(item => (
                      <li key={`bookmark-${item.id}`}>
                          <Button variant="link" className="p-0 h-auto font-normal text-muted-foreground hover:text-primary justify-start text-left text-sm" onClick={() => onItemSelect(item.id, isPaper(item) ? 'paper' : 'note')}>
                              {isPaper(item) ? <Book className="mr-2 h-4 w-4" /> : <FileText className="mr-2 h-4 w-4" />}
                              <span className="truncate">{item.title}</span>
                          </Button>
                      </li>
                  ))
              ) : (
                  <p className="text-sm text-muted-foreground">No bookmarks yet.</p>
              )}
          </ul>
        </div>
      ),
    },
  ];

  return (
     <div className={cn("a4-page", isCoverPage && "bg-transparent shadow-none border-0")}>
      <div className="relative">
        <div className="relative flex h-[400px] w-full flex-col items-center justify-center overflow-hidden rounded-lg mb-16">
            <div className="text-center">
                <div className="text-4xl md:text-6xl">
                    <Logo />
                </div>
                <p className="mt-4 text-lg text-muted-foreground">
                  Your <Highlighter>digital notebook</Highlighter> for mastering{" "}
                  <Highlighter>every bit of</Highlighter> A/L{" "}
                  <Highlighter color="hsl(var(--accent))">ICT studies</Highlighter>.
                </p>
            </div>
        </div>

        <h2 className="font-headline text-3xl font-bold mb-4">Dashboard</h2>
        <BentoGrid className="lg:grid-rows-2">
          {features.map((feature) => (
            <BentoCard key={feature.name} {...feature} />
          ))}
        </BentoGrid>

        <div className="mt-16">
          <h2 className="font-headline text-3xl font-bold mb-4">Your Learning Tracks</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl">
            Tracks help you organize your studies. You can create separate tracks for your first-time learning, revision, or past papers. Each track saves its own progress, bookmarks, and history.
          </p>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tracks.map(track => {
                const progress = (track.completedTopics.length / syllabusOrder.length) * 100;
                const nextLesson = findNextLesson(track.completedTopics);
                
                return (
                  <div key={track.id} className="bg-card p-4 rounded-lg border flex flex-col">
                      <div className="flex-grow">
                          <h3 className="flex items-center gap-3 text-lg font-headline font-semibold">
                              <TrendingUp className="h-6 w-6 text-primary/70" />
                              <span>{track.name}</span>
                          </h3>
                          <div className="my-3">
                              <Progress value={progress} />
                              <p className="text-xs text-muted-foreground mt-1 text-right">{Math.round(progress)}% Complete</p>
                          </div>
                          {nextLesson ? (
                            <p className="text-sm text-muted-foreground">
                                Next up: <span className="font-semibold text-foreground">{nextLesson.title}</span>
                            </p>
                          ) : (
                            <p className="text-sm font-semibold text-green-600">Congratulations! You've completed all lessons in this track.</p>
                          )}
                      </div>
                      <Button
                          variant={nextLesson ? "outline" : "default"}
                          className="w-full mt-4"
                          onClick={() => nextLesson && onItemSelect(nextLesson.id, "note")}
                          disabled={!nextLesson}
                      >
                         {nextLesson ? (
                           <>Continue Learning <ArrowRight className="ml-2 h-4 w-4" /></>
                         ) : (
                            "Track Completed!"
                         )}
                      </Button>
                  </div>
                )
              })}
           </div>
        </div>

        <div className="mt-16">
          <h2 className="font-headline text-3xl font-bold mb-4">
            Table of Contents
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl">
            Browse the main chapters of the A/L ICT curriculum. Select a chapter
            to start learning.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.topics.map((topic, index) => (
              <div
                key={topic.id}
                className="bg-card p-4 rounded-lg border flex flex-col"
              >
                <div className="flex-grow">
                  <h3 className="flex items-start gap-3 text-lg font-headline font-semibold">
                    <span className="text-2xl font-bold text-primary/70 dark:text-primary/50">
                      {(index + 1).toString().padStart(2, "0")}
                    </span>
                    <span>{topic.title}</span>
                  </h3>
                </div>
                <Button
                  variant="outline"
                  className="w-full mt-4"
                  onClick={() => onItemSelect(topic.id, "topic")}
                >
                  Go to Chapter <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <ItemListDialog
        isOpen={isRecentModalOpen}
        onOpenChange={setRecentModalOpen}
        title="Recently Viewed Items"
        items={lastViewedItems}
        onItemSelect={onItemSelect}
      />
      <ItemListDialog
        isOpen={isBookmarkModalOpen}
        onOpenChange={setBookmarkModalOpen}
        title="Bookmarked Items"
        items={bookmarkedItems}
        onItemSelect={onItemSelect}
      />
    </div>
  );
};
