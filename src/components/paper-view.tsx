

"use client";

import React, { useState } from 'react';
import type { Paper, PaperI, PaperII, MCQQuestion, StructuredQuestion, PaperPart, MarkingComponent, Note } from "@/lib/types";
import { Button } from "./ui/button";
import { Link, CheckCircle, XCircle, RefreshCcw, Award } from "lucide-react";
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { cn } from '@/lib/utils';
import { Progress } from './ui/progress';
import { ButtonGroup } from './ui/button-group';
import { NoteView } from './note-view';
import { PastPaperDiagram } from './diagrams/past-paper-diagrams';
import { CodeBlock } from './ui/code-block';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from './ui/scroll-area';
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from './ui/tooltip';


const parseQuestionContent = (content: string) => {
    const regex = /\[DIAGRAM:([^\]]+)\]|\[CODE:(python|html|php|text)\]([\s\S]*?)\[\/CODE\]/g;
    const parts = content.split(regex);

    return parts.map((part, index) => {
        if (!part) return null;
        
        // Matched Diagram ID is at index 1, 4, 7, ...
        if (index % 4 === 1 && part) {
             return <PastPaperDiagram key={index} id={part} />;
        }
        
        // Matched language type is at index 2, 5, 8...
        const lang = parts[index - 1]; 
        // Matched Code content is at index 3, 6, 9, ...
        if (index % 4 === 3 && part) {
            return <CodeBlock key={index} code={part.trim()} />;
        }

        // The text between matches
        if (index % 4 === 0) {
            return <div key={index} dangerouslySetInnerHTML={{ __html: part }} />;
        }

        return null;
    });
};


interface PaperViewProps {
    paper: Paper | Note; // Allow both Paper and Note for model papers
    onNoteLinkClick: (noteId: string) => void;
}

const MCQQuestionView = ({ 
    question, 
    onNoteLinkClick,
    selectedAnswer,
    onAnswerChange,
    isSubmitted,
}: { 
    question: MCQQuestion, 
    onNoteLinkClick: (noteId: string) => void;
    selectedAnswer?: string;
    onAnswerChange: (questionId: string, answer: string) => void;
    isSubmitted: boolean;
}) => {
    const isCorrect = isSubmitted && selectedAnswer === question.correctAnswer.toString();
    const isIncorrect = isSubmitted && selectedAnswer && selectedAnswer !== question.correctAnswer.toString();
    
    return (
        <div id={question.id} className={cn("p-4 rounded-lg border transition-colors", isSubmitted && (isCorrect ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : isIncorrect ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : ''))}>
            <div className="flex items-start mb-4">
                <span className="font-bold mr-4">{question.questionNumber}.</span>
                <div className="flex-grow prose prose-p:my-1 prose-p:leading-normal prose-sm max-w-none">{parseQuestionContent(question.content)}</div>
            </div>
            
            <RadioGroup 
              value={selectedAnswer}
              onValueChange={(value) => onAnswerChange(question.id, value)}
              disabled={isSubmitted}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2 mt-2 pl-8"
            >
                {question.options.map((option, index) => {
                    const optionValue = (index + 1).toString();
                    const isThisOptionCorrect = question.correctAnswer.toString() === optionValue;
                    const isThisOptionSelected = selectedAnswer === optionValue;

                    return (
                        <div key={index} className="flex items-center space-x-2">
                            <RadioGroupItem value={optionValue} id={`${question.id}-opt${index}`} />
                            <Label 
                                htmlFor={`${question.id}-opt${index}`} 
                                className={cn(
                                    "flex-1 text-sm",
                                    isSubmitted && isThisOptionCorrect && "font-bold text-green-700 dark:text-green-400",
                                    isSubmitted && isThisOptionSelected && !isThisOptionCorrect && "font-bold line-through text-red-700 dark:text-red-400"
                                )}
                            >
                                ({index + 1}) {option}
                            </Label>
                            {isSubmitted && isThisOptionSelected && (
                                isCorrect ? <CheckCircle className="h-5 w-5 text-green-500" /> : <XCircle className="h-5 w-5 text-red-500" />
                            )}
                        </div>
                    );
                })}
            </RadioGroup>
            
            {isSubmitted && question.relatedNoteId && (
                <div className="mt-4 flex justify-end no-print">
                    <Button variant="link" size="sm" onClick={() => onNoteLinkClick(question.relatedNoteId!)}>
                        <Link className="h-4 w-4 mr-1" />
                        View Related Note
                    </Button>
                </div>
            )}
        </div>
    );
};

const MarkingSchemeView = ({ scheme, totalMarks }: { scheme: MarkingComponent[], totalMarks: number }) => (
    <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
            <DialogTitle>ලකුණු දීමේ පටිපාටිය</DialogTitle>
             <DialogDescription>
                ප්‍රශ්නය සඳහා ලකුණු ලබා දෙන ආකාරය පහත විස්තර කෙරේ.
            </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] pr-4">
             <div className="space-y-2 text-sm">
                {scheme.map(item => (
                    <div key={item.id} className="flex justify-between items-start p-2 rounded bg-muted">
                        <div className="flex-grow pr-4">
                            <p>{item.description}</p>
                            {item.notes && <p className="text-xs text-muted-foreground mt-1">({item.notes})</p>}
                        </div>
                        <span className="font-bold text-primary whitespace-nowrap">ලකුණු {item.marks}</span>
                    </div>
                ))}
            </div>
             <div className="text-right font-bold mt-4 border-t pt-2">එකතුව: ලකුණු {totalMarks}</div>
        </ScrollArea>
    </DialogContent>
);


const StructuredQuestionView = ({ question, onNoteLinkClick }: { question: StructuredQuestion, onNoteLinkClick: (noteId: string) => void; }) => {
    return (
        <div id={question.id} className="mb-8 break-inside-avoid">
             <div className="flex items-start mb-4">
                <span className="font-bold mr-4">{question.questionNumber}.</span>
                <div className="flex-grow prose prose-sm max-w-none prose-p:my-1 prose-p:leading-normal">{parseQuestionContent(question.content)}</div>
            </div>

            <div className="flex justify-end items-center gap-4 mt-4 no-print">
                 {question.relatedNoteId && (
                    <Button variant="link" size="sm" onClick={() => onNoteLinkClick(question.relatedNoteId!)}>
                        <Link className="h-4 w-4 mr-1" />
                        අදාළ සටහන බලන්න
                    </Button>
                )}
                {question.markingScheme && (
                     <Dialog>
                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <DialogTrigger asChild>
                                        <Button variant="ghost" size="icon">
                                            <Award className="h-5 w-5" />
                                        </Button>
                                    </DialogTrigger>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>ලකුණු දීමේ පටිපාටිය</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                        <MarkingSchemeView scheme={question.markingScheme} totalMarks={question.totalMarks} />
                    </Dialog>
                )}
            </div>
        </div>
    );
};

const PaperPartView = ({ part, onNoteLinkClick }: { part: PaperPart, onNoteLinkClick: (noteId: string) => void; }) => {
    const isMCQPart = (q: any): q is MCQQuestion => q.hasOwnProperty('options');

    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleAnswerChange = (questionId: string, answer: string) => {
        if(isSubmitted) return;
        setAnswers(prev => ({...prev, [questionId]: answer}));
    };

    const checkAnswers = () => {
        setIsSubmitted(true);
    };

    const reset = () => {
        setAnswers({});
        setIsSubmitted(false);
    }
    
    const mcqQuestions = part.questions.filter(isMCQPart);
    const { score, total } = React.useMemo(() => {
        if (!isSubmitted || mcqQuestions.length === 0) return { score: 0, total: mcqQuestions.length };
        const correctAnswers = mcqQuestions.filter(q => answers[q.id] === q.correctAnswer.toString()).length;
        return { score: correctAnswers, total: mcqQuestions.length };
    }, [isSubmitted, answers, mcqQuestions]);


    return (
        <div className="mb-8">
            <h3 className="font-headline text-lg font-bold mb-2 text-center">{part.title}</h3>
            <p className="text-center italic mb-6 text-sm">{part.instructions}</p>
            <div className="space-y-4">
                {part.questions.map(q => 
                    isMCQPart(q) ? (
                        <MCQQuestionView 
                            key={q.id} 
                            question={q} 
                            onNoteLinkClick={onNoteLinkClick}
                            selectedAnswer={answers[q.id]}
                            onAnswerChange={handleAnswerChange}
                            isSubmitted={isSubmitted}
                        />
                    ) : (
                        <StructuredQuestionView key={q.id} question={q as StructuredQuestion} onNoteLinkClick={onNoteLinkClick} />
                    )
                )}
            </div>
             {mcqQuestions.length > 0 && (
                <div className="flex flex-wrap gap-4 items-center justify-between no-print border-t pt-6 mt-10">
                    {isSubmitted && (
                        <Card className="p-4 flex-grow">
                            <CardHeader className="p-0 pb-2">
                            <CardTitle className="text-lg">ප්‍රතිඵල</CardTitle>
                            </CardHeader>
                            <CardContent className="p-0 flex items-center gap-4">
                                <p className="text-2xl font-bold">{score} / {total}</p>
                                <Progress value={(score/total) * 100} className="w-48" />
                                <p className="font-semibold">{((score/total) * 100).toFixed(2)}%</p>
                            </CardContent>
                        </Card>
                    )}
                    <div className="flex-grow flex justify-end">
                        <ButtonGroup>
                            <Button onClick={checkAnswers} disabled={Object.keys(answers).length !== total || isSubmitted}>
                                {isSubmitted ? 'පිළිතුරු පරීක්ෂා කරන ලදී' : `පිළිතුරු පරීක්ෂා කරන්න (${Object.keys(answers).length}/${total})`}
                            </Button>
                            {isSubmitted && (
                                <Button onClick={reset} variant="outline">
                                    <RefreshCcw className="mr-2 h-4 w-4" /> නැවත උත්සහ කරන්න
                                </Button>
                            )}
                        </ButtonGroup>
                    </div>
                </div>
             )}
        </div>
    );
}

const PaperIView = ({ content, onNoteLinkClick }: { content: PaperI; onNoteLinkClick: (noteId: string) => void; }) => {
    return <PaperPartView part={content as PaperPart} onNoteLinkClick={onNoteLinkClick} />;
};

const PaperIIView = ({ content, onNoteLinkClick }: { content: PaperII, onNoteLinkClick: (noteId: string) => void; }) => {
    return (
        <div>
            <PaperPartView part={content.partA} onNoteLinkClick={onNoteLinkClick} />
            {content.partB && content.partB.questions.length > 0 && <PaperPartView part={content.partB} onNoteLinkClick={onNoteLinkClick} />}
        </div>
    );
};


export function PaperView({ paper, onNoteLinkClick }: PaperViewProps) {
    const isFullPaper = (p: Paper | Note): p is Paper => 'year' in p && 'content' in p && typeof p.content === 'object';
    
    if (!isFullPaper(paper)) {
        return <NoteView note={paper as Note} onQuestionLinkClick={onNoteLinkClick} />;
    }

    const isModelPaper = paper.id.startsWith("model-paper");
    const isPaperI = (content: PaperI | PaperII): content is PaperI => 'questions' in content && Array.isArray((content as any).questions);
    const paperType = isPaperI(paper.content) ? "I" : "II";

    const instructions = 'instructions' in paper.content 
        ? paper.content.instructions 
        : paper.content.partA?.instructions;

    const defaultIssuer = {
        sinhala: "ශ්‍රී ලංකා විභාග දෙපාර්තමේන්තුව",
        tamil: "இலங்கைப் பரீட்சைத் திணைக்களம்",
        english: "Department of Examinations, Sri Lanka"
    };
    
    const getIssuer = (p: Paper) => {
        if (!p.issuer || typeof p.issuer !== 'object') return defaultIssuer;
        return { ...defaultIssuer, ...p.issuer };
    };

    const issuer = getIssuer(paper);
    
    const subjectCode = paper.subjectCode?.toString() || 'S';

    const { mainTitle, subTitle, englishTitle } = React.useMemo(() => {
        if (isModelPaper && typeof paper.title === 'string' && paper.title.includes('/')) {
            const parts = paper.title.split('/');
            return { mainTitle: parts[0], subTitle: parts[1], englishTitle: parts[2] };
        }
        return { mainTitle: paper.title, subTitle: '', englishTitle: '' };
    }, [paper.title, isModelPaper]);

    return (
        <div className="a4-page">
             <div className="text-xs font-mono flex justify-between">
                <span>{isModelPaper ? `ModelPaper/${paper.year}/${subjectCode}/${paperType}` : `AL/${paper.year}/${subjectCode}/S-${paperType}`}</span>
            </div>
            <div className="paper-container">
                 <div className="paper-main-header">
                    <div className="paper-top-strip">
                        <div className="logo-placeholder"><Award className="h-6 w-6 text-muted-foreground"/></div>
                        <div className="text-center leading-tight">
                            <p className="font-bold">{issuer.sinhala}</p>
                            <p className="font-bold">{issuer.tamil}</p>
                            <p className="font-bold">{issuer.english}</p>
                        </div>
                        <div className="logo-placeholder"><Award className="h-6 w-6 text-muted-foreground"/></div>
                    </div>

                     <div className="paper-title-section text-center justify-center">
                        <div className="text-center leading-tight">
                            {isModelPaper ? (
                                <>
                                 <p className="font-bold">{mainTitle}</p>
                                 <p className="font-bold">{subTitle}</p>
                                 <p className="font-bold">{englishTitle}</p>
                                </>
                             ) : (
                                <>
                                 <p className="font-bold">අධ්‍යයන පොදු සහතික පත්‍ර (උසස් පෙළ) විභාගය, {paper.year}({new Date(paper.year, 0, 1).getFullYear() + 1})</p>
                                 <p className="font-bold">கல்விப் பொதுத் தராதரப் பத்திர (உயர் தரப்) பரீட்சை, {paper.year}({new Date(paper.year, 0, 1).getFullYear() + 1})</p>
                                 <p className="font-bold">General Certificate of Education (Adv. Level) Examination, {paper.year}({new Date(paper.year, 0, 1).getFullYear() + 1})</p>
                                </>
                             )}
                        </div>
                    </div>


                    <div className="paper-info-section">
                        <div className="paper-info-box text-left">
                             <p className="leading-tight">තොරතුරු හා සන්නිවේදන තාක්ෂණය</p>
                             <p className="leading-tight">தகவல், தொடர்பாடல் தொழினுட்பவியல்</p>
                            <p className="font-bold leading-tight">Information & Communication Technology</p>
                        </div>
                         <div className="paper-info-code-boxes">
                            <div className="paper-info-box-small">{isModelPaper ? paper.year.toString().slice(-2) : paper.year.toString().slice(-2)}</div>
                            <div className="paper-info-box-small">{subjectCode}</div>
                            <div className="paper-info-box-small">{paperType === 'I' ? 'I' : 'II'}</div>
                        </div>
                        <div className="paper-info-box text-left">
                             <p className="italic leading-tight">{paper.time.split('/')[0]}</p>
                             <p className="italic leading-tight">{paper.time.split('/')[1]}</p>
                             <p className="font-bold italic leading-tight">{paper.time.split('/')[2]}</p>
                        </div>
                    </div>
                </div>

                <div className="paper-instructions-section mt-2">
                    <p className="font-bold mb-2">උපදෙස්:</p>
                    <div className="italic text-sm space-y-1">
                        {instructions && instructions.split('\\n').map((line, index) => (
                            <p key={index}>{line}</p>
                        ))}
                    </div>
                </div>

                <div className="paper-content-section">
                    {isPaperI(paper.content) 
                        ? <PaperIView content={paper.content} onNoteLinkClick={onNoteLinkClick} /> 
                        : <PaperIIView content={paper.content as PaperII} onNoteLinkClick={onNoteLinkClick} />}
                </div>
                 <div className="paper-footer">
                    <hr className="paper-hr" />
                </div>
            </div>
        </div>
    );
}
