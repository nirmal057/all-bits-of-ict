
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

const PaperIView = ({ content, onNoteLinkClick }: { content: PaperI; onNoteLinkClick: (noteId: string) => void; }) => {
    return (
        <div>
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
        return 'questions' in content && Array.isArray((content as PaperI).questions);
    }
    const paperType = isPaperI(paper.content) ? "I" : "II";

    return (
        <div className="a4-page">
             <div className="text-xs font-mono flex justify-between">
                <span>AL/{paper.year}/{paper.subjectCode}/S-{paperType}</span>
            </div>
            <div className="paper-container">
                 <div className="paper-main-header">
                    <div className="paper-top-strip">
                        <div className="logo-placeholder" />
                        <div className="text-center leading-tight">
                            <p className="font-bold">ශ්‍රී ලංකා විභාග දෙපාර්තමේන්තුව</p>
                            <p className="font-bold">இலங்கைப் பரீட்சைத் திணைக்களம்</p>
                            <p className="font-bold">Department of Examinations, Sri Lanka</p>
                        </div>
                        <div className="logo-placeholder" />
                    </div>

                     <div className="paper-title-section text-center justify-center">
                        <div className="text-center leading-tight">
                             <p className="font-bold">අධ්‍යයන පොදු සහතික පත්‍ර (උසස් පෙළ) විභාගය, 2023(2024)</p>
                             <p className="font-bold">கல்விப் பொதுத் தராதரப் பத்திர (உயர் தரப்) பரீட்சை, 2023(2024)</p>
                             <p className="font-bold">General Certificate of Education (Adv. Level) Examination, 2023(2024)</p>
                        </div>
                    </div>


                    <div className="paper-info-section">
                        <div className="paper-info-box text-left">
                             <p className="leading-tight">තොරතුරු හා සන්නිවේදන තාක්ෂණය</p>
                             <p className="leading-tight">தகவல், தொடர்பாடல் தொழினுட்பவியல்</p>
                            <p className="font-bold leading-tight">Information & Communication Technology</p>
                        </div>
                         <div className="paper-info-code-boxes">
                            <div className="paper-info-box-small">{paper.year.toString().slice(-2)}</div>
                            <div className="paper-info-box-small">S</div>
                            <div className="paper-info-box-small">{paperType}</div>
                        </div>
                        <div className="paper-info-box text-left">
                             <p className="italic leading-tight">පැය තුනයි</p>
                             <p className="italic leading-tight">மூன்று மணித்தியாலம்</p>
                             <p className="font-bold italic leading-tight">Three hours</p>
                        </div>
                    </div>
                </div>

                <div className="paper-instructions-section mt-2">
                    <p className="font-bold mb-2">Instructions:</p>
                    <div className="italic text-sm space-y-1">
                        <p>* Answer all the questions.</p>
                        <p>* Write your Index Number in the space provided in the answer sheet.</p>
                        <p>* Instructions are also given on the back of the answer sheet. Follow those carefully.</p>
                        <p>* In each of the questions 1 to 50, pick one of the alternatives from (1), (2), (3), (4), (5) which is correct or most appropriate and mark your response on the answer sheet with a cross (x) in accordance with the instructions given on the back of the answer sheet.</p>
                        <p>* Use of calculators is not allowed.</p>
                    </div>
                </div>

                <div className="paper-content-section">
                    {isPaperI(paper.content) 
                        ? <PaperIView content={paper.content} onNoteLinkClick={onNoteLinkClick} /> 
                        : <PaperIIView content={paper.content as PaperII} onNoteLinkClick={onNoteLinkClick} />}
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
