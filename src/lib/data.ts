import type { Note, Topic, Paper, MCQQuestion, StructuredQuestion, PaperII } from "./types";
import { data } from "./data/index";

const getAllNotes = (topics: Topic[]): Note[] => {
  let notes: Note[] = [];
  for (const topic of topics) {
    if (topic.notes) {
      notes = notes.concat(topic.notes);
    }
    if (topic.subTopics) {
      notes = notes.concat(getAllNotes(topic.subTopics));
    }
  }
  return notes;
};

export const allNotes: Note[] = getAllNotes(data.topics);

export const allPapers: Paper[] = data.pastPapers;

const extractQuestions = (paper: Paper): (MCQQuestion | StructuredQuestion)[] => {
    if (paper.content.hasOwnProperty('questions')) {
        return (paper.content as any).questions;
    }
    const paperII = paper.content as any;
    return [...(paperII.partA?.questions || []), ...(paperII.partB?.questions || [])];
}

export const allQuestions: (MCQQuestion | StructuredQuestion)[] = data.pastPapers.flatMap(extractQuestions);


// This flattens all content into a single array for searching.
export const allContent: (Note | Paper)[] = [
  ...allNotes,
  ...data.pastPapers,
  ...data.modelPapers,
  ...data.tools,
];

export { data };
