import type { Paper } from "../../types";

export const paper2020: Paper = {
    id: "past-paper-2020",
    title: "2020 A/L ICT Paper",
    year: 2020,
    subject: "Information and Communication Technology",
    subjectCode: 20,
    time: "Three hours",
    confidentiality: "Confidential",
    content: {
      title: "Paper I",
      instructions: "* Answer all the questions.\n* Write your Index Number in the space provided in the answer sheet.\n* Instructions are also given on the back of the answer sheet. Follow those carefully.\n* In each of the questions 1 to 50, pick one of the alternatives from (1), (2), (3), (4), (5) which is correct or most appropriate and mark your response on the answer sheet with a cross (x) in accordance with the instructions given on the back of the answer sheet.\n* Use of calculators is not allowed.",
      questions: [
         {
            id: "pq-2020-p1-1",
            questionNumber: 1,
            content: "<p>A computer processor will operate fastest when the data that it wants is in the</p>",
            options: [ "cache memory.", "hard disk.", "magnetic tape.", "main memory.", "optical disk."],
            correctAnswer: 1,
            relatedNote: "note-2-4-0"
          },
          {
            id: "pq-2020-p1-2",
            questionNumber: 2,
            content: "<p>Which of the following hardware components will lose data when the power to a computer is switched off?</p><p>A - registers</p><p>B - cache memory</p><p>C - main memory</p><p>D - ROM</p><p>E - RAM</p><p>F - hard disk</p>",
            options: [ "A, B and C only", "A and C only", "A and B only", "A only", "All A, B, C, D, E, F" ],
            correctAnswer: 1,
            relatedNote: "note-2-4-0"
          }
      ]
    }
  };
