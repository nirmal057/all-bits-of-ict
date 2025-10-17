
"use client";

import type { Paper, PaperI, PaperII, MCQQuestion, StructuredQuestion, PaperPart } from "@/lib/types";
import { Button } from "./ui/button";
import { Link } from "lucide-react";

interface PaperViewProps {
    paper: Paper;
    onNoteLinkClick: (noteId: string) => void;
}

const MCQQuestionView = ({ question, onNoteLinkClick }: { question: MCQQuestion, onNoteLinkClick: (noteId: string) => void; }) => {
    return (
        <div id={question.id} className="mb-6 content-container">
            <div className="flex justify-between items-start">
                <p className="font-semibold mb-2 flex-grow">{question.questionNumber}. <span dangerouslySetInnerHTML={{ __html: question.content }} /></p>
                {question.relatedNote && (
                    <Button variant="link" size="sm" onClick={() => onNoteLinkClick(question.relatedNote!)}>
                        <Link className="h-4 w-4 mr-1" />
                        View Note
                    </Button>
                )}
            </div>
            <ol className="list-[lower-decimal] list-inside pl-4 space-y-1">
                {question.options.map((option, index) => (
                    <li key={index}>({index + 1}) {option}</li>
                ))}
            </ol>
        </div>
    );
};

const StructuredQuestionView = ({ question, onNoteLinkClick }: { question: StructuredQuestion, onNoteLinkClick: (noteId: string) => void; }) => {
    return (
        <div id={question.id} className="mb-8 content-container">
             <div className="flex justify-between items-start">
                <p className="font-semibold mb-2 flex-grow">{question.questionNumber}</p>
                 {question.relatedNote && (
                    <Button variant="link" size="sm" onClick={() => onNoteLinkClick(question.relatedNote!)}>
                        <Link className="h-4 w-4 mr-1" />
                        View Note
                    </Button>
                )}
            </div>
            <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: question.content }} />
        </div>
    );
};

const PaperPartView = ({ part, onNoteLinkClick }: { part: PaperPart, onNoteLinkClick: (noteId: string) => void; }) => {
    return (
        <div className="mb-8">
            <h3 className="font-headline text-2xl font-bold mb-2 text-center">{part.title}</h3>
            <p className="text-center italic mb-6">{part.instructions}</p>
            {part.questions.map(q => <StructuredQuestionView key={q.id} question={q} onNoteLinkClick={onNoteLinkClick} />)}
        </div>
    );
}

const PaperIView = ({ content, onNoteLinkClick }: { content: PaperI, onNoteLinkClick: (noteId: string) => void; }) => {
    return (
        <div>
            <h2 className="font-headline text-3xl font-bold mb-4 text-center">{content.title}</h2>
            <p className="text-center italic mb-8">{content.instructions}</p>
            {content.questions.map(q => <MCQQuestionView key={q.id} question={q} onNoteLinkClick={onNoteLinkClick} />)}
        </div>
    );
};

const PaperIIView = ({ content, onNoteLinkClick }: { content: PaperII, onNoteLinkClick: (noteId: string) => void; }) => {
    return (
        <div>
            <h2 className="font-headline text-3xl font-bold mb-4 text-center">{content.title}</h2>
            <PaperPartView part={content.partA} onNoteLinkClick={onNoteLinkClick} />
            {content.partB.questions.length > 0 && <PaperPartView part={content.partB} onNoteLinkClick={onNoteLinkClick} />}
        </div>
    );
};


export function PaperView({ paper, onNoteLinkClick }: PaperViewProps) {

    const isPaperI = (content: PaperI | PaperII): content is PaperI => {
        return 'questions' in content && Array.isArray((content as PaperI).questions) && 'instructions' in content;
    }

    return (
        <div className="a4-page">
            <div className="text-center mb-8">
                <p className="font-bold">{paper.confidentiality}</p>
                <p>.................................................</p>
                <h1 className="font-headline text-3xl font-bold my-4">{paper.subject}</h1>
                <p className="font-semibold">{paper.year}</p>
                <div className="flex justify-between items-center mt-4">
                    <span>Index Number: ....................</span>
                    <span>[{paper.time}]</span>
                </div>
            </div>

            {isPaperI(paper.content) 
                ? <PaperIView content={paper.content} onNoteLinkClick={onNoteLinkClick} /> 
                : <PaperIIView content={paper.content as PaperII} onNoteLinkClick={onNoteLinkClick} />}
        </div>
    );
}

    