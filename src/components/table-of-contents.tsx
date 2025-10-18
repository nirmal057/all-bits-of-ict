
"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { DataStructure, Topic, Note, Paper } from "@/lib/types";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FileText, Book, Construction } from "lucide-react";

interface TableOfContentsProps {
  data: DataStructure;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onItemSelect: (id: string, type: 'note' | 'paper' | 'tool') => void;
}

const TopicMenu = ({ topics, onItemSelect }: { topics: Topic[], onItemSelect: (id: string, type: 'note') => void }) => (
  <Accordion type="multiple" className="w-full">
    {topics.map(topic => (
      <AccordionItem value={topic.id} key={topic.id}>
        <AccordionTrigger className="text-left hover:no-underline">{topic.title}</AccordionTrigger>
        <AccordionContent>
          <div className="pl-4 border-l">
            {topic.notes && topic.notes.length > 0 && (
              <ul className="space-y-1 py-2">
                {topic.notes.map(note => (
                  <li key={note.id}>
                    <button onClick={() => onItemSelect(note.id, 'note')} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground w-full text-left p-1 rounded hover:bg-muted">
                      <FileText className="h-4 w-4 flex-shrink-0" />
                      <span className="flex-grow">{note.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {topic.subTopics && topic.subTopics.length > 0 && (
              <TopicMenu topics={topic.subTopics} onItemSelect={onItemSelect} />
            )}
          </div>
        </AccordionContent>
      </AccordionItem>
    ))}
  </Accordion>
);

const PapersMenu = ({ papers, onItemSelect }: { papers: Paper[], onItemSelect: (id: string, type: 'paper') => void }) => (
    <div className="space-y-2">
        {papers.sort((a,b) => b.year - a.year).map(paper => (
            <button key={paper.id} onClick={() => onItemSelect(paper.id, 'paper')} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground w-full text-left p-2 rounded hover:bg-muted">
                <Book className="h-4 w-4 flex-shrink-0" />
                <span className="flex-grow">{paper.title}</span>
            </button>
        ))}
    </div>
);

const ToolsMenu = ({ tools, onItemSelect }: { tools: Note[], onItemSelect: (id: string, type: 'tool') => void }) => (
    <div className="space-y-2">
        {tools.map(tool => (
            <button key={tool.id} onClick={() => onItemSelect(tool.id, 'tool')} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground w-full text-left p-2 rounded hover:bg-muted">
                <Construction className="h-4 w-4 flex-shrink-0" />
                <span className="flex-grow">{tool.title}</span>
            </button>
        ))}
    </div>
);


export function TableOfContents({ data, isOpen, onOpenChange, onItemSelect }: TableOfContentsProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-full max-w-sm sm:max-w-md p-0">
        <SheetHeader className="p-6 pb-2">
          <SheetTitle>Table of Contents</SheetTitle>
          <SheetDescription>Browse and navigate to notes, papers, and tools.</SheetDescription>
        </SheetHeader>
        <div className="px-6">
            <Tabs defaultValue="notes">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="notes">Notes</TabsTrigger>
                    <TabsTrigger value="papers">Papers</TabsTrigger>
                    <TabsTrigger value="tools">Tools</TabsTrigger>
                </TabsList>
                <ScrollArea className="h-[calc(100vh-150px)] mt-4">
                    <TabsContent value="notes" className="pr-4">
                        <TopicMenu topics={data.topics} onItemSelect={onItemSelect} />
                    </TabsContent>
                    <TabsContent value="papers" className="pr-4">
                        <PapersMenu papers={data.pastPapers} onItemSelect={onItemSelect} />
                    </TabsContent>
                    <TabsContent value="tools" className="pr-4">
                         <ToolsMenu tools={data.tools} onItemSelect={onItemSelect} />
                    </TabsContent>
                </ScrollArea>
            </Tabs>
        </div>
      </SheetContent>
    </Sheet>
  );
}
