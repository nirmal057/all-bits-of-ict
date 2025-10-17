
"use client"

import type { Note, Paper, MCQQuestion, StructuredQuestion } from "@/lib/types";
import { Badge } from "./ui/badge";
import { Tag, Link, FileClock } from 'lucide-react';
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { allPapers } from "@/lib/data";
import { Button } from "./ui/button";

interface NoteViewProps {
  note: Note;
  onQuestionLinkClick: (questionId: string) => void;
  printSettings?: { includeQuestions: boolean };
}

const getQuestionById = (questionId: string): { question: MCQQuestion | StructuredQuestion, paper: Paper } | null => {
    for (const paper of allPapers) {
        const questions = paper.content.hasOwnProperty('questions')
            ? (paper.content as any).questions
            : [...(paper.content as any).partA.questions, ...(paper.content as any).partB.questions];
        
        const foundQuestion = questions.find((q: any) => q.id === questionId);
        if (foundQuestion) {
            return { question: foundQuestion, paper };
        }
    }
    return null;
}


const RelatedQuestions = ({ questionIds, onQuestionLinkClick }: { questionIds: string[], onQuestionLinkClick: (questionId: string) => void }) => {
    if (!questionIds || questionIds.length === 0) return null;

    const questions = questionIds.map(getQuestionById).filter(Boolean) as { question: MCQQuestion | StructuredQuestion, paper: Paper }[];

    return (
        <div className="my-8 print:my-4">
            <Accordion type="single" collapsible defaultValue="item-1">
                <AccordionItem value="item-1">
                    <AccordionTrigger className="text-xl font-headline font-semibold no-print">
                        Related Past Paper Questions
                    </AccordionTrigger>
                    <AccordionContent>
                        <div className="space-y-4 pt-4">
                            {questions.map(({ question, paper }) => (
                                <div key={question.id} className="p-4 border rounded-lg bg-muted/50">
                                    <div className="flex justify-between items-center mb-2">
                                        <p className="font-semibold text-sm">
                                            {paper.title} - Q{typeof question.questionNumber === 'string' ? question.questionNumber : question.questionNumber}
                                        </p>
                                        <Button variant="ghost" size="sm" onClick={() => onQuestionLinkClick(question.id)}>
                                            <Link className="h-4 w-4 mr-2" />
                                            Go to question
                                        </Button>
                                    </div>
                                    <div className="prose prose-sm max-w-none text-muted-foreground" dangerouslySetInnerHTML={{ __html: question.content }} />
                                </div>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
             {/* This section will only be visible during printing */}
            <div className="hidden print:block pt-4">
                <h3 className="font-headline text-xl font-semibold mb-4 border-b pb-2">Related Past Paper Questions</h3>
                 <div className="space-y-4 pt-2">
                    {questions.map(({ question, paper }) => (
                        <div key={question.id} className="p-4 border rounded-lg bg-slate-50">
                            <p className="font-semibold text-sm mb-2">
                                {paper.title} - Q{typeof question.questionNumber === 'string' ? question.questionNumber : question.questionNumber}
                            </p>
                            <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: question.content }} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export function NoteView({ note, onQuestionLinkClick, printSettings = { includeQuestions: true } }: NoteViewProps) {
    const diagramImage = PlaceHolderImages.find(img => img.id === note.diagram);

    return (
        <div className="a4-page">
            <h1 className="font-headline text-4xl font-bold mb-2">{note.title}</h1>
            <div className="flex items-center gap-2 mb-8 text-muted-foreground">
                <Tag className="h-4 w-4" />
                {note.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
            </div>

            {note.type === 'html' ? (
                <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: note.content }} />
            ) : (
                <pre className="whitespace-pre-wrap font-body text-base">{note.content}</pre>
            )}

            {diagramImage && (
                <div className="my-8">
                    <h3 className="font-headline text-xl font-semibold mb-4">Diagram</h3>
                    <Image
                        src={diagramImage.imageUrl}
                        alt={diagramImage.description}
                        width={600}
                        height={400}
                        className="rounded-lg border shadow-sm"
                        data-ai-hint={diagramImage.imageHint}
                    />
                </div>
            )}
            
            <div className={printSettings.includeQuestions ? '' : 'print:hidden'}>
                <RelatedQuestions questionIds={note.relatedQuestions || []} onQuestionLinkClick={onQuestionLinkClick} />
            </div>
        </div>
    );
}

    