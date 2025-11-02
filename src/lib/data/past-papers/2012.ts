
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
      title: "Paper I & II",
       partA: {
        title: "Part A - Structured Essay",
        instructions: "Answer all questions on this paper itself.",
        questions: [
            {
                id: "pq-2012-p2-1a-i",
                questionNumber: "1(a)(i)",
                content: "<p>දත්ත සහ තොරතුරු අතර ඇති ප්‍රධාන වෙනස සුදුසු නිදසුනක් යොදා ගනිමින් පැහැදිලි කරන්න.</p>",
                totalMarks: 0,
                relatedNoteId: "note-1-1-1"
            }
        ]
      },
      partB: {
        title: "Part B - Essay",
        instructions: "Answer any four questions only.",
        questions: [
            {
                id: "pq-2012-p1-3",
                questionNumber: 3,
                content: "<p>“………… යනු කිසියම් අර්ථයක් ලබා දීම සඳහා සකස් කරනු ලැබූ දත්ත වේ.” ඉහත ප්‍රකාශයේ හිස්තැන පිරවීම සඳහා වඩාත් යෝග්‍ය වන්නේ කුමක් ද?</p>",
                options: ["ගොනු (Files)", "ක්‍රමලේඛ (Programs)", "තොරතුරු (Information)", "වස්තු (Objects)", "වාර්තා (Records)"],
                correctAnswer: 3,
                totalMarks: 0,
                relatedNoteId: "note-1-1-1"
            }
        ]
      }
    }
  };
