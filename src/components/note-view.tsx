

"use client"

import type { Note, Paper, MCQQuestion, StructuredQuestion, Activity } from "@/lib/types";
import { Badge } from "./ui/badge";
import { Tag, Link } from 'lucide-react';
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { allPapers } from "@/lib/data";
import { Button } from "./ui/button";
import { DataVsInfoQuiz } from "./activities/data-vs-info-quiz";
import { DataProcessingAnimation } from "./activities/data-processing-animation";
import { ValuableInfoQuiz } from "./activities/valuable-info-quiz";
import { QualitativeVsQuantitativeQuiz } from "./activities/qualitative-vs-quantitative-quiz";
import { ErgonomicsQuiz } from "./activities/ergonomics-quiz";
import { CloudServiceSorter } from "./activities/cloud-service-sorter";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { useState } from "react";
import { WwwDeconstructed } from "./activities/www-deconstructed";
import { HardwareSoftwareSorter } from "./activities/hardware-software-sorter";
import { ProprietaryFossSorter } from "./activities/proprietary-foss-sorter";
import { NumberSystemConverter } from "./activities/number-system-converter";
import { SignedNumberConverter } from "./activities/signed-number-converter";
import { NumberDisplay } from "./number-display";
import { ColorPickerTool } from "./activities/color-picker-tool";
import { PositionalAbacus } from "./activities/positional-abacus";

interface NoteViewProps {
  note: Note;
  onQuestionLinkClick: (questionId: string) => void;
  printSettings?: { includeQuestions: boolean, includeActivities: boolean };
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

const ActivityRenderer = ({ activity, isPrintView }: { activity: Activity, isPrintView: boolean }) => {
    switch (activity) {
        case 'activity-data-vs-info-quiz':
            return <DataVsInfoQuiz isPrintView={isPrintView} />;
        case 'activity-data-processing-animation':
            return <DataProcessingAnimation isPrintView={isPrintView} />;
        case 'activity-valuable-info-quiz':
            return <ValuableInfoQuiz isPrintView={isPrintView} />;
        case 'activity-qual-vs-quan-quiz':
            return <QualitativeVsQuantitativeQuiz isPrintView={isPrintView} />;
        case 'activity-ergonomics-quiz':
            return <ErgonomicsQuiz isPrintView={isPrintView} />;
        case 'activity-cloud-service-sorter':
            return <CloudServiceSorter isPrintView={isPrintView} />;
        case 'activity-www-deconstructed':
            return <WwwDeconstructed isPrintView={isPrintView} />;
        case 'activity-hardware-software-sorter':
            return <HardwareSoftwareSorter isPrintView={isPrintView} />;
        case 'activity-proprietary-foss-sorter':
            return <ProprietaryFossSorter isPrintView={isPrintView} />;
        case 'activity-number-system-converter':
            return <NumberSystemConverter isPrintView={isPrintView} />;
        case 'activity-signed-number-converter':
            return <SignedNumberConverter isPrintView={isPrintView} />;
        case 'activity-color-picker-tool':
            return <ColorPickerTool isPrintView={isPrintView} />;
        case 'activity-positional-abacus':
            return (
              <div className="space-y-4">
                <PositionalAbacus isPrintView={isPrintView} base={2} places={8} />
                <PositionalAbacus isPrintView={isPrintView} base={8} places={6} />
                <PositionalAbacus isPrintView={isPrintView} base={16} places={6} />
              </div>
            );
        default:
            return null;
    }
};

const Activities = ({ activities, printSettings }: { activities: Activity[], printSettings: { includeActivities: boolean } }) => {
    if (!activities || activities.length === 0) return null;

    return (
        <div className={printSettings.includeActivities ? 'my-8' : 'my-8 print:hidden'}>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-xl">Activities</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {activities.map(activity => (
                      <div key={activity}>
                        <div className="web-view">
                          <ActivityRenderer activity={activity} isPrintView={false} />
                        </div>
                         <div className="print-view">
                          <ActivityRenderer activity={activity} isPrintView={true} />
                        </div>
                      </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
};


export function NoteView({ note, onQuestionLinkClick, printSettings = { includeQuestions: true, includeActivities: true } }: NoteViewProps) {
    const diagramImage = PlaceHolderImages.find(img => img.id === note.diagram);

    // A simple parser to replace <NumberDisplay> placeholders with the actual component
    const parseAndRenderContent = (htmlContent: string) => {
        const parts = htmlContent.split(/(<NumberDisplay\s+value="[^"]+"\s+base=\{\d+\}\s*\/>)/g);
        return parts.map((part, index) => {
            if (part.startsWith('<NumberDisplay')) {
                const valueMatch = part.match(/value="([^"]+)"/);
                const baseMatch = part.match(/base=\{(\d+)\}/);
                if(valueMatch && baseMatch) {
                    const value = valueMatch[1];
                    const base = parseInt(baseMatch[1], 10) as 2 | 8 | 10 | 16;
                    return <NumberDisplay key={index} value={value} base={base} />;
                }
            }
            return <div key={index} dangerouslySetInnerHTML={{ __html: part }} />;
        });
    };

    return (
        <div className="a4-page">
            
            <h1 className="font-headline text-4xl font-bold mb-2">{note.title}</h1>
            <div className="flex items-center gap-2 mb-8 text-muted-foreground">
                <Tag className="h-4 w-4" />
                {note.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
            </div>

            <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: note.content }} />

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
            
            <Activities activities={note.activities || []} printSettings={printSettings} />

            <div className={printSettings.includeQuestions ? '' : 'print:hidden'}>
                <RelatedQuestions questionIds={note.relatedQuestions || []} onQuestionLinkClick={onQuestionLinkClick} />
            </div>
        </div>
    );
}
