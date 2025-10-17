"use client"

import type { Note } from "@/lib/types";
import { Badge } from "./ui/badge";
import { Tag, BookOpen } from 'lucide-react';
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

interface PrintPreviewProps {
  notes: Note[];
}

export function PrintPreview({ notes }: PrintPreviewProps) {
  if (notes.length === 0) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-8">
            <BookOpen className="h-16 w-16 mb-4" />
            <h2 className="text-2xl font-semibold font-headline">Print Preview</h2>
            <p>Select notes from the sidebar to preview them for printing.</p>
        </div>
    );
  }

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
            </div>
        );
      })}
    </div>
  );
}
