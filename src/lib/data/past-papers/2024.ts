import type { Paper } from "../../types";

export const paper2024: Paper = {
    id: "past-paper-2024",
    title: "2024 A/L ICT Paper",
    year: 2024,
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
            id: "pq-2024-p2-2a-i",
            questionNumber: "2(a)(i)",
            content: "<p>The input given by the user to an ICT system is processed and the required output is generated. In this Input-Process-Output cycle, the steps are referred to as A, B, and C. Identify the missing terms.</p><p><b>A:</b> .......................</p><p><b>B:</b> .......................</p><p><b>C:</b> .......................</p>",
            totalMarks: 3,
            markingScheme: [
              { id: "m-2024-2a-i-A", description: "A: Input/Data", marks: 1 },
              { id: "m-2024-2a-i-B", description: "B: Process", marks: 1 },
              { id: "m-2024-2a-i-C", description: "C: Output/Information", marks: 1 }
            ],
            relatedNote: "note-1-1-2"
          },
          {
            id: "pq-2024-p2-2d",
            questionNumber: "2(d)",
            content: "<p>The ICT sector has a high energy demand. Production of electronic devices and their use requires energy. Most energy production in the world still results in CO2 emissions, adding to global warming. Thus, there is a significant contribution of ICT to global warming. Identify a significant contribution of the ICT sector to global warming.</p>",
            totalMarks: 1,
            relatedNote: "note-1-4-1"
          },
          {
            id: "pq-2024-p2-2e",
            questionNumber: "2(e)",
            content: "<p>Collected data could be used for targeted advertising/given to third parties, resulting in privacy violation/breach. Provide an example of a negative contribution of ICT related to data usage.</p>",
            totalMarks: 1,
            relatedNote: "note-1-4-1"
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
