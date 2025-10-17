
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
            <div className="paper-container">
                <div className="paper-top-strip">
                    <div className="font-mono text-xs">AL/{paper.year}/{paper.subjectCode}/S-{paperType}</div>
                    <div className="font-bold text-sm">| All Rights Reserved |</div>
                    <div />
                </div>
                <div className="paper-main-header">
                    <div className="paper-title-section">
                        <div className="logo-placeholder" />
                        <div className="text-center leading-tight">
                            <p className="font-bold text-sm">இலங்கைப் பரீட்சைத் திணைக்களம்</p>
                            <p className="font-bold text-sm"> දෙපාර්තමේන්තුව, ශ්‍රී ලංකා</p>
                            <p className="font-bold text-sm">Department of Examinations, Sri Lanka</p>
                        </div>
                        <div className="logo-placeholder" />
                    </div>

                     <div className="paper-title-section text-center justify-center">
                        <div className="text-center leading-tight">
                             <p className="font-bold">கல்விப் பொதுத் தராதரப் பத்திர (உயர் தர)ப் பரீட்சை, ஓகஸ்ட் {paper.year}</p>
                             <p className="font-bold">අ.පො.ස (උසස් පෙළ) විභාගය, අගෝස්තු {paper.year}</p>
                             <p className="font-bold">General Certificate of Education (Adv. Level) Examination, August {paper.year}</p>
                        </div>
                    </div>


                    <div className="paper-info-section">
                        <div className="paper-info-box">
                             <p className="leading-tight">தகவல், தொடர்பாடல் தொழினுட்பவியல்</p>
                             <p className="leading-tight">තොරතුරු හා සන්නිවේදන තාක්ෂණය</p>
                            <p className="font-bold leading-tight">Information & Communication Technology</p>
                        </div>
                         <div className="paper-info-code-boxes">
                            <div className="paper-info-box-small">{paper.subjectCode}</div>
                            <div className="paper-info-box-small">S</div>
                            <div className="paper-info-box-small">{paperType}</div>
                        </div>
                        <div className="paper-info-box">
                             <p className="italic leading-tight">மணித்தியாலம் மூன்று</p>
                             <p className="italic leading-tight">පැය තුනයි</p>
                             <p className="font-bold italic leading-tight">Three hours</p>
                        </div>
                    </div>
                </div>

                <div className="paper-instructions-section mt-2">
                    <p className="font-bold mb-2">Important:</p>
                    <ul className="list-disc list-inside text-sm space-y-1">
                        <li>This paper consists of 50 questions.</li>
                        <li>Answer all the questions.</li>
                        <li>For each question, select the correct or most appropriate answer from the options (1), (2), (3), (4), (5).</li>
                        <li>Mark your answer on the answer sheet provided with a Cross (X).</li>
                    </ul>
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
