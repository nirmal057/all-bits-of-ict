export interface Note {
  id: string;
  title: string;
  content: string;
  type: 'markdown' | 'html';
  tags: string[];
  diagram?: string;
}
