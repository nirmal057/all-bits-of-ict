export interface Note {
  id: string;
  title: string;
  content: string;
  type: 'markdown' | 'html';
  tags: string[];
  diagram?: string;
}

export interface Topic {
  id: string;
  title: string;
  notes?: Note[];
  subTopics?: Topic[];
}

export interface DataStructure {
  topics: Topic[];
  pastPapers: Note[];
  modelPapers: Note[];
  tools: Note[];
}
