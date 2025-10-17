

"use client"

import type { Note, Paper, MCQQuestion, StructuredQuestion, Activity } from "@/lib/types";
import { Badge } from "./ui/badge";
import { Tag, BookOpen } from 'lucide-react';
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { allPapers } from "@/lib/data";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { DataVsInfoQuiz } from "./activities/data-vs-info-quiz";
import { DataProcessingAnimation } from "./activities/data-processing-animation";
import { ValuableInfoQuiz } from "./activities/valuable-info-quiz";
import { QualitativeVsQuantitativeQuiz } from "./activities/qualitative-vs-quantitative-quiz";
import { ErgonomicsQuiz } from "./activities/ergonomics-quiz";
import { CloudServiceSorter } from "./activities/cloud-service-sorter";
import { WwwDeconstructed } from "./activities/www-deconstructed";
import { HardwareSoftwareSorter } from "./activities/hardware-software-sorter";
import { ProprietaryFossSorter } from "./activities/proprietary-foss-sorter";
import { NumberSystemConverter } from "./activities/number-system-converter";
import { SignedNumberConverter } from "./activities/signed-number-converter";
import { NumberDisplay } from "./number-display";
import { ColorPickerTool } from "./activities/color-picker-tool";
import { PositionalAbacus } from "./activities/positional-abacus";


interface PrintPreviewProps {
  notes: Note[];
  printSettings: { includeQuestions: boolean; includeActivities: boolean };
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

const RelatedQuestionsPrint = ({ questionIds }: { questionIds?: string[] }) => {
    if (!questionIds || questionIds.length === 0) return null;

    const questions = questionIds.map(getQuestionById).filter(Boolean) as { question: MCQQuestion | StructuredQuestion, paper: Paper }[];
    if(questions.length === 0) return null;

    return (
        <div className="my-8 print:my-4">
            <div className="pt-4">
                <h3 className="font-headline text-xl font-semibold mb-4 border-b pb-2">Related Past Paper Questions</h3>
                 <div className="space-y-4 pt-2">
                    {questions.map(({ question, paper }) => (
                        <div key={question.id} className="p-4 border rounded-lg bg-slate-50 break-inside-avoid">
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

const ActivitiesPrint = ({ activities }: { activities?: Activity[] }) => {
    if (!activities || activities.length === 0) return null;

    return (
        <div className="my-8 print:my-4 break-before-page">
             <h3 className="font-headline text-xl font-semibold mb-4 border-b pb-2">Activities</h3>
            <div className="space-y-6">
                {activities.map(activity => (
                    <div key={activity} className="p-4 border rounded-lg bg-slate-50 break-inside-avoid">
                        <ActivityRenderer activity={activity} isPrintView={true} />
                    </div>
                ))}
            </div>
        </div>
    );
};


export function PrintPreview({ notes, printSettings }: PrintPreviewProps) {
  if (notes.length === 0) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-8">
            <BookOpen className="h-16 w-16 mb-4" />
            <h2 className="text-2xl font-semibold font-headline">Print Preview</h2>
            <p>Select notes from the sidebar to preview them for printing.</p>
        </div>
    );
  }
    
  // A simple parser to replace <NumberDisplay> placeholders with the actual component
  // For print view, we just render the value without interactivity.
  const parseAndRenderContentForPrint = (htmlContent: string) => {
      const contentWithRenderedNumbers = htmlContent.replace(
          /<NumberDisplay\s+value="([^"]+)"\s+base={(\d+)}\s*\/>/g,
          (match, value, base) => {
              return `<span class="font-mono bg-gray-200 px-1 rounded">${value}<sub>${base}</sub></span>`;
          }
      );
      return <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: contentWithRenderedNumbers }} />;
  };


  return (
    <div>
      {notes.map((note) => {
        const diagramImage = PlaceHolderImages.find(img => img.id === note.diagram);
        return (
            <div key={note.id} className="a4-page">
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
                {printSettings.includeQuestions && <RelatedQuestionsPrint questionIds={note.relatedQuestions} />}
                {printSettings.includeActivities && <ActivitiesPrint activities={note.activities} />}
            </div>
        );
      })}
    </div>
  );
}
