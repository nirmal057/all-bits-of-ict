import type { DataStructure, Note, Topic } from "../types";
import { topics_structure } from "./topics";
import { notes } from "./notes";
import { pastPapers } from "./past-papers";
import { modelPapers } from "./model-papers";
import { tools } from "./tools";

const allNotesMap = new Map<string, Note>(notes.map(note => [note.id, note]));

const assignNotesToTopics = (topics: Topic[]): Topic[] => {
    return topics.map(topic => {
        const newTopic: Topic = { ...topic };
        if (newTopic.notes) {
            newTopic.notes = newTopic.notes.map(noteRef => allNotesMap.get((noteRef as any).id) as Note).filter(Boolean);
        }
        if (newTopic.subTopics) {
            newTopic.subTopics = assignNotesToTopics(newTopic.subTopics);
        }
        return newTopic;
    });
};

const hydratedTopics = assignNotesToTopics(topics_structure);

export const data: DataStructure = {
  topics: hydratedTopics,
  pastPapers,
  modelPapers,
  tools,
};
