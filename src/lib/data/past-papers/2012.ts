
import type { Paper } from "../../types";

export const paper2012: Paper = {
    id: "past-paper-2012",
    title: "A/L ICT Paper - 2012",
    examName: {
      sinhala: "අධ්‍යයන පොදු සහතික පත්‍ර (උසස් පෙළ) විභාගය",
      tamil: "கல்விப் பொதுத் தராதரப் பத்திர (உயர் தர)ப் பரீட்சை",
      english: "General Certificate of Education (Adv. Level) Examination",
    },
    year: 2012,
    issuer: {
      sinhala: "ශ්‍රී ලංකා විභාග දෙපාර්තමේන්තුව",
      tamil: "இலங்கைப் பரீட்சைத் திணைக்களம்",
      english: "Department of Examinations, Sri Lanka"
    },
    subject: "තොරතුරු හා සන්නිවේදන තාක්ෂණය",
    subjectCode: 20,
    time: {
      sinhala: "පැය තුනයි",
      tamil: "மூன்று மணித்தியாலம்",
      english: "Three hours"
    },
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
