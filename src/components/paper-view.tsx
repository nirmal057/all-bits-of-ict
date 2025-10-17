
"use client";

import type { Paper, PaperI, PaperII, MCQQuestion, StructuredQuestion, PaperPart } from "@/lib/types";
import { Button } from "./ui/button";
import { Link } from "lucide-react";

interface PaperViewProps {
    paper: Paper;
    onNoteLinkClick: (noteId: string) => void;
}

const MCQQuestionView = ({ question, index, onNoteLinkClick }: { question: MCQQuestion, index: number, onNoteLinkClick: (noteId: string) => void; }) => {
    return (
        <div id={question.id} className="mb-6">
            <div className="flex justify-between items-start">
                 <div className="flex items-start">
                    <span className="font-bold mr-4">{question.questionNumber}.</span>
                    <div className="flex-grow prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: question.content }} />
                </div>
                {question.relatedNote && (
                    <Button variant="link" size="sm" onClick={() => onNoteLinkClick(question.relatedNote!)} className="no-print">
                        <Link className="h-4 w-4 mr-1" />
                        View Note
                    </Button>
                )}
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-2 mt-2 pl-8">
                {question.options.map((option, index) => (
                    <li key={index} className="text-sm">({index + 1}) {option}</li>
                ))}
            </ol>
        </div>
    );
};

const StructuredQuestionView = ({ question, onNoteLinkClick }: { question: StructuredQuestion, onNoteLinkClick: (noteId: string) => void; }) => {
    return (
        <div id={question.id} className="mb-8 break-inside-avoid">
             <div className="flex justify-between items-start">
                <p className="font-semibold mb-2 flex-grow">{question.questionNumber}</p>
                 {question.relatedNote && (
                    <Button variant="link" size="sm" onClick={() => onNoteLinkClick(question.relatedNote!)} className="no-print">
                        <Link className="h-4 w-4 mr-1" />
                        View Note
                    </Button>
                )}
            </div>
            <div className="prose max-w-none text-sm" dangerouslySetInnerHTML={{ __html: question.content }} />
        </div>
    );
};

const PaperPartView = ({ part, onNoteLinkClick }: { part: PaperPart, onNoteLinkClick: (noteId: string) => void; }) => {
    return (
        <div className="mb-8">
            <h3 className="font-headline text-lg font-bold mb-2 text-center">{part.title}</h3>
            <p className="text-center italic mb-6 text-sm">{part.instructions}</p>
            {part.questions.map(q => <StructuredQuestionView key={q.id} question={q} onNoteLinkClick={onNoteLinkClick} />)}
        </div>
    );
}

const PaperIView = ({ content, onNoteLinkClick }: { content: PaperI, onNoteLinkClick: (noteId: string) => void; }) => {
    return (
        <div>
             <div className="paper-instructions">
                <p className="font-bold text-base">Instructions:</p>
                <ul className="list-disc list-inside text-sm space-y-1 mt-2">
                    <li>Answer <b>all</b> questions.</li>
                    <li>This paper consists of 50 questions.</li>
                    <li>For each question, select the <b>correct</b> or <b>most appropriate</b> answer from the options (1), (2), (3), (4), (5).</li>
                    <li>Mark your answer on the answer sheet provided with a <b>Cross (X)</b> in accordance with the instructions.</li>
                     <li>Use of calculators is not allowed.</li>
                </ul>
            </div>
            <div className="mt-4">
                {content.questions.map((q, index) => <MCQQuestionView key={q.id} index={index} question={q} onNoteLinkClick={onNoteLinkClick} />)}
            </div>
        </div>
    );
};

const PaperIIView = ({ content, onNoteLinkClick }: { content: PaperII, onNoteLinkClick: (noteId: string) => void; }) => {
    return (
        <div>
            <div className="text-center my-4">
                 <h2 className="font-headline text-lg font-bold">{content.title}</h2>
            </div>
            <PaperPartView part={content.partA} onNoteLinkClick={onNoteLinkClick} />
            {content.partB.questions.length > 0 && <PaperPartView part={content.partB} onNoteLinkClick={onNoteLinkClick} />}
        </div>
    );
};


export function PaperView({ paper, onNoteLinkClick }: PaperViewProps) {

    const isPaperI = (content: PaperI | PaperII): content is PaperI => {
        return 'questions' in content && Array.isArray((content as PaperI).questions) && 'instructions' in content;
    }
    const paperType = isPaperI(paper.content) ? "I" : "II";
    const paperCode = paper.subjectCode ? `${paper.subjectCode}` : ``;


    return (
        <div className="a4-page">
            <div className="paper-view">
                <div className="paper-header">
                    <div className="flex justify-between items-center text-xs font-mono">
                        <span>AL/{paper.year}({paper.year+1})/{paper.subjectCode}/E-{paperType}</span>
                        <span className="text-center text-xs font-sans">මුළුමනින් ම අයිතිය සුරැකේ/முழுப் பதிப்புரிமையுடையது/All Rights Reserved</span>
                        <span className="font-bold">1228</span>
                    </div>
                    <hr className="paper-hr" />
                    <div className="text-center my-1">
                        <div className="flex justify-between items-center">
                            <div className="logo-placeholder"></div>
                            <div className="flex flex-col text-xs leading-tight">
                                <span className="font-bold">ශ්‍රී ලංකා විභාග දෙපාර්තමේන්තුව</span>
                                <span className="font-bold">இலங்கைப் பரீட்சைத் திணைக்களம்</span>
                                <span className="font-bold">Department of Examinations, Sri Lanka</span>
                            </div>
                            <div className="logo-placeholder"></div>
                        </div>
                    </div>
                    <div className="text-center font-bold my-1 space-y-0 leading-tight">
                        <p>අධ්‍යයන පොදු සහතික පත්‍ර (උසස් පෙළ) විභාගය, {paper.year}({paper.year+1})</p>
                        <p>கல்விப் பொதுத் தராதரப் பத்திர (உயர் தர)ப் பரீட்சை, {paper.year}({paper.year+1})</p>
                        <p>General Certificate of Education (Adv. Level) Examination, {paper.year}({paper.year+1})</p>
                    </div>
                </div>

                <div className="paper-body">
                    <div className="paper-subject-block">
                        <div className="text-xs flex-1 space-y-1">
                            <p className="font-bold">තොරතුරු හා සන්නිවේදන තාක්ෂණය I</p>
                            <p className="font-bold">தகவல், தொடர்பாடல் தொழினுட்பவியல் I</p>
                            <p className="font-bold text-sm">Information & Communication Technology I</p>
                        </div>
                        <div className="paper-code-box">
                            <span>{paperCode}</span>
                            <span className="border-l-2 border-black pl-1">E</span>
                            <span className="border-l-2 border-black pl-1">{paperType}</span>
                        </div>
                        <div className="text-xs text-right flex-1 space-y-1">
                            <p className="font-bold">පැය දෙකයි</p>
                            <p className="font-bold">இரண்டு மணித்தியாலம்</p>
                            <p className="font-bold text-sm">Two hours</p>
                        </div>
                    </div>
                    
                    <div className="paper-content">
                        {isPaperI(paper.content) 
                            ? <PaperIView content={paper.content} onNoteLinkClick={onNoteLinkClick} /> 
                            : <PaperIIView content={paper.content as PaperII} onNoteLinkClick={onNoteLinkClick} />}
                    </div>
                </div>

                <div className="paper-footer">
                    <hr className="paper-hr" />
                    <div className="flex justify-between items-center text-xs font-mono">
                        <span>- {paper.subjectCode} -</span>
                        <span>[See page two]</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
