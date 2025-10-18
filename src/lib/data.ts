
import type { Note, Topic, Paper, MCQQuestion, StructuredQuestion, PaperII } from "./types";
import { data } from "./data/index";

const getAllNotes = (topics: Topic[]): Note[] => {
  let notes: Note[] = [];
  for (const topic of topics) {
    if (topic.notes) {
      // The notes are just references like {id: "note-1-1-1"}, so we need to find the full note object
      const noteIds = topic.notes.map(n => (n as any).id);
      const foundNotes = data.notes.filter(n => noteIds.includes(n.id));
      notes = notes.concat(foundNotes);
    }
    if (topic.subTopics) {
      notes = notes.concat(getAllNotes(topic.subTopics));
    }
  }
  return notes;
};


export const allNotes: Note[] = data.notes;

export const allPapers: Paper[] = data.pastPapers;

const extractQuestions = (paper: Paper): (MCQQuestion | StructuredQuestion)[] => {
    if (paper.content.hasOwnProperty('questions')) {
        return (paper.content as any).questions;
    }
    const paperII = paper.content as any;
    return [...(paperII.partA?.questions || []), ...(paperII.partB?.questions || [])];
}

export const allQuestions: (MCQQuestion | StructuredQuestion)[] = data.pastPapers.flatMap(extractQuestions);

const flattenTopicsForContent = (topics: Topic[]): (Topic | Note)[] => {
  let content: (Topic | Note)[] = [];
  topics.forEach(topic => {
    // Only add the topic if it doesn't have a single note that shares its title
    const singleNoteMatch = topic.notes && topic.notes.length === 1 && data.notes.find(n => n.id === (topic.notes[0] as any).id && n.title === topic.title);
    if (!singleNoteMatch) {
        content.push(topic);
    }

    if (topic.notes) {
      const noteIds = topic.notes.map(n => (n as any).id);
      content.push(...data.notes.filter(n => noteIds.includes(n.id)));
    }
    if (topic.subTopics) {
      content.push(...flattenTopicsForContent(topic.subTopics));
    }
  });
  return content;
}

// This flattens all content into a single array for searching.
export const allContent: (Note | Paper | Topic)[] = [
  ...flattenTopicsForContent(data.topics),
  ...data.pastPapers,
  ...data.modelPapers,
  ...data.tools,
  ...data.glossary.map(g => ({ ...g, type: 'glossary' as const, content: '', tags: [] }))
];


export { data };
