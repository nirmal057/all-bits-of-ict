
import type { Paper } from "../../types";

export const paper2012: Paper = {
    id: "past-paper-2012",
    title: "2012 A/L ICT Paper",
    year: 2012,
    subject: "Information and Communication Technology",
    subjectCode: 20,
    time: "Three hours",
    confidentiality: "Confidential",
    content: {
      title: "Paper II",
       partA: {
        title: "Part A - Structured Essay",
        instructions: "Answer all questions on this paper itself.",
        questions: []
      },
      partB: {
        title: "Part B - Essay",
        instructions: "Answer any four questions only.",
        questions: [
          {
            id: "pq-2012-p2-4a",
            questionNumber: "4(a)",
            content: "<p>List the Inputs and the Output for the problem: Inputs: i) Input to indicate end of iteration ii) Food Type/Price of the food type iii) Number of items of the food type Output: Payment due for the tray</p>",
            totalMarks: 2,
            relatedNoteId: "note-1-1-2"
          }
        ]
      }
    }
  };
