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

const flattenTopicsForContent = (topics: Topic[]): (Topic | Note)[] => {
  let content: (Topic | Note)[] = [];
  topics.forEach(topic => {
    content.push(topic); // Add the topic itself
    if (topic.notes) {
      content.push(...topic.notes);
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
].filter(item => {
    if ('notes' in item && item.notes?.length === 1) {
        return false;
    }
    return true;
});


export { data };
