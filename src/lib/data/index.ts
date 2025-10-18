
import type { DataStructure, Note, Topic } from "../types";
import { topics_structure } from "./topics";
import { notes as allNotesData } from "./notes";
import { pastPapers } from "./past-papers";
import { modelPapers } from "./model-papers";
import { tools } from "./tools";
import { glossary } from "./glossary";

const assignNotesToTopics = (topics: Topic[]): Topic[] => {
    return topics.map(topic => {
        const newTopic: Topic = { ...topic };
        if (newTopic.subTopics) {
            newTopic.subTopics = assignNotesToTopics(newTopic.subTopics);
        }
        return newTopic;
    });
};

const hydratedTopics = assignNotesToTopics(topics_structure);

export const data: DataStructure = {
  topics: hydratedTopics,
  notes: allNotesData,
  pastPapers,
  modelPapers,
  tools,
  glossary,
};
