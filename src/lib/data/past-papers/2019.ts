import type { Paper } from "../../types";

export const paper2019: Paper = {
    id: "past-paper-2019",
    title: "2019 A/L ICT Paper",
    year: 2019,
    subject: "Information and Communication Technology",
    subjectCode: 20,
    time: "Three hours",
    confidentiality: "Confidential",
    content: {
      title: "Paper II",
      partA: {
        title: "Part A - Structured Essay",
        instructions: "Answer all questions on this paper itself.",
        questions: [
          {
            id: "pq-2019-p2-3b-v",
            questionNumber: "3(b)(v)",
            content: "<p>In data transmission, for the process of error detection, a ....................... is added to a binary string to ensure that the total number of 1-bits in the string is either even or odd.</p>",
            totalMarks: 1,
            relatedNote: "note-6-3-0"
          }
        ]
      },
      partB: {
         title: "Part B - Essay",
        instructions: "Answer any four questions only.",
        questions: []
      }
    }
  };
